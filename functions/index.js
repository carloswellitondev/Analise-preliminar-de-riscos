/**
 * Cloud Functions — APR Vetria
 * Gestão de Usuários do Sistema (CRUD via Admin SDK)
 *
 * Todas as funções validam que o chamador possui perfil 'admin'
 * antes de executar qualquer operação.
 */

const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");

initializeApp();
const db = getFirestore();
const auth = getAuth();

/**
 * Verifica se o chamador é um admin ativo.
 * @param {string} callerUid - UID do usuário chamador
 * @returns {Promise<void>} - Rejeita com HttpsError se não for admin
 */
async function assertCallerIsAdmin(callerUid) {
    if (!callerUid) {
        throw new HttpsError("unauthenticated", "Usuário não autenticado.");
    }
    const callerDoc = await db.collection("users").doc(callerUid).get();
    if (!callerDoc.exists) {
        throw new HttpsError("permission-denied", "Perfil do usuário não encontrado.");
    }
    const callerData = callerDoc.data();
    if (callerData.role !== "admin") {
        throw new HttpsError("permission-denied", "Apenas administradores podem executar esta ação.");
    }
    if (callerData.ativo === false) {
        throw new HttpsError("permission-denied", "Conta de administrador desativada.");
    }
}

/**
 * Cria um novo usuário no Firebase Auth e no Firestore.
 * Parâmetros: { email, password, nome, role }
 * Retorna: { uid, email, nome, role }
 */
exports.createSystemUser = onCall({ region: "southamerica-east1" }, async (request) => {
    await assertCallerIsAdmin(request.auth?.uid);

    const { email, password, nome, role } = request.data;

    // Validações
    if (!email || !password || !nome || !role) {
        throw new HttpsError("invalid-argument", "Todos os campos são obrigatórios: email, password, nome, role.");
    }

    const validRoles = ["executante", "gestor", "analista", "admin"];
    if (!validRoles.includes(role)) {
        throw new HttpsError("invalid-argument", `Perfil inválido. Use: ${validRoles.join(", ")}`);
    }

    if (password.length < 10) {
        throw new HttpsError("invalid-argument", "A senha deve ter no mínimo 10 caracteres.");
    }

    try {
        // Cria no Firebase Auth
        const userRecord = await auth.createUser({
            email: email.trim().toLowerCase(),
            password: password,
            displayName: nome.trim(),
        });

        // Cria documento no Firestore
        await db.collection("users").doc(userRecord.uid).set({
            uid: userRecord.uid,
            email: userRecord.email,
            nome: nome.trim(),
            role: role,
            ativo: true,
            criadoPor: request.auth.uid,
            criadoEm: FieldValue.serverTimestamp(),
            atualizadoEm: FieldValue.serverTimestamp(),
        });

        return {
            uid: userRecord.uid,
            email: userRecord.email,
            nome: nome.trim(),
            role: role,
        };
    } catch (error) {
        if (error.code === "auth/email-already-exists") {
            throw new HttpsError("already-exists", "Já existe um usuário com este e-mail.");
        }
        if (error.code === "auth/invalid-email") {
            throw new HttpsError("invalid-argument", "E-mail inválido.");
        }
        console.error("Erro ao criar usuário:", error);
        throw new HttpsError("internal", "Erro interno ao criar usuário.");
    }
});

/**
 * Atualiza dados de um usuário existente.
 * Parâmetros: { uid, nome?, role?, ativo? }
 * Retorna: { success: true }
 */
exports.updateSystemUser = onCall({ region: "southamerica-east1" }, async (request) => {
    await assertCallerIsAdmin(request.auth?.uid);

    const { uid, nome, role, ativo } = request.data;

    if (!uid) {
        throw new HttpsError("invalid-argument", "UID do usuário é obrigatório.");
    }

    const validRoles = ["executante", "gestor", "analista", "admin"];
    if (role && !validRoles.includes(role)) {
        throw new HttpsError("invalid-argument", `Perfil inválido. Use: ${validRoles.join(", ")}`);
    }

    try {
        const updates = { atualizadoEm: FieldValue.serverTimestamp() };
        const authUpdates = {};

        if (nome !== undefined) {
            updates.nome = nome.trim();
            authUpdates.displayName = nome.trim();
        }
        if (role !== undefined) {
            updates.role = role;
        }
        if (ativo !== undefined) {
            updates.ativo = ativo;
            authUpdates.disabled = !ativo;
        }

        // Atualiza Firestore
        await db.collection("users").doc(uid).update(updates);

        // Se for necessário, atualiza o Firebase Auth
        if (Object.keys(authUpdates).length > 0) {
            await auth.updateUser(uid, authUpdates);
        }

        return { success: true };
    } catch (error) {
        console.error("Erro ao atualizar usuário:", error);
        throw new HttpsError("internal", "Erro interno ao atualizar usuário.");
    }
});

//Remove um usuário do Firebase Auth, Firestore e sessions.
exports.deleteSystemUser = onCall({ region: "southamerica-east1" }, async (request) => {
    await assertCallerIsAdmin(request.auth?.uid);

    const { uid } = request.data;

    if (!uid) {
        throw new HttpsError("invalid-argument", "UID do usuário é obrigatório.");
    }

    // Não pode excluir a si mesmo
    if (uid === request.auth.uid) {
        throw new HttpsError("failed-precondition", "Você não pode excluir sua própria conta.");
    }

    try {
        // Remove do Firebase Auth
        await auth.deleteUser(uid);

        // Remove do Firestore
        await db.collection("users").doc(uid).delete();

        // Remove sessão se existir
        const sessionRef = db.collection("sessions").doc(uid);
        const sessionDoc = await sessionRef.get();
        if (sessionDoc.exists) {
            await sessionRef.delete();
        }

        return { success: true };
    } catch (error) {
        if (error.code === "auth/user-not-found") {
            // Mesmo que não exista no Auth, limpa do Firestore
            await db.collection("users").doc(uid).delete().catch(() => {});
            return { success: true };
        }
        console.error("Erro ao excluir usuário:", error);
        throw new HttpsError("internal", "Erro interno ao excluir usuário.");
    }
});
