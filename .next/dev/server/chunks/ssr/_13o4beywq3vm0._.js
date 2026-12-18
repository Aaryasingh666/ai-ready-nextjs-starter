(()=>{"use strict";module.exports=["[project]/.next-internal/server/app/users/page/actions.mjs { ACTIONS_MODULE0 => \"[project]/src/actions/users.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "406b62a1ab339318a86cf24b948b38c73456330edf",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteUserAction"],
    "609ccebbbbff7570308eed64ff15191d5b8c71c811",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createUserAction"],
    "60c79c0965dfb39aa7ab9ee69697cf771959d6cf10",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateUserAction"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f2e$next$2d$internal$2f$server$2f$app$2f$users$2f$page$2f$actions$2e$mjs__$7b$__ACTIONS_MODULE0__$3d3e$__$225b$project$5d2f$src$2f$actions$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$2922$__$7d$__$5b$app$2d$rsc$5d$__$28$server__actions__loader$2c$__ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i('[project]/.next-internal/server/app/users/page/actions.mjs { ACTIONS_MODULE0 => "[project]/src/actions/users.ts [app-rsc] (ecmascript)" } [app-rsc] (server actions loader, ecmascript) <locals>');
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/users.ts [app-rsc] (ecmascript)");
}),"[project]/.next-internal/server/app/users/page/actions.mjs { ACTIONS_MODULE0 => \"[project]/src/actions/users.ts [app-rsc] (ecmascript)\" } [app-rsc] (server actions loader, ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$actions$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/actions/users.ts [app-rsc] (ecmascript)");
;
;
;
;
;
}),"[project]/src/actions/users.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/* __next_internal_action_entry_do_not_use__ [{"406b62a1ab339318a86cf24b948b38c73456330edf":{"name":"deleteUserAction"},"609ccebbbbff7570308eed64ff15191d5b8c71c811":{"name":"createUserAction"},"60c79c0965dfb39aa7ab9ee69697cf771959d6cf10":{"name":"updateUserAction"}},"src/actions/users.ts",""] */ __turbopack_context__.s([
    "createUserAction",
    ()=>createUserAction,
    "deleteUserAction",
    ()=>deleteUserAction,
    "updateUserAction",
    ()=>updateUserAction
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/server-reference.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/users.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-validate.js [app-rsc] (ecmascript)");
;
;
;
;
async function createUserAction(_prev, formData) {
    const data = {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        phone: String(formData.get("phone") ?? "")
    };
    if (!data.name) {
        return {
            error: {
                name: "Name is required"
            }
        };
    }
    if (!data.email) {
        return {
            error: {
                email: "email is required"
            }
        };
    }
    if (!data.phone) {
        return {
            error: {
                phone: "phone is required"
            }
        };
    }
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createUser"])(data);
    } catch (e) {
        return {
            error: {
                general: e instanceof Error ? e.message : "Create failed"
            }
        };
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/users?tab=list&toast=" + encodeURIComponent("User created (demo)"));
}
const updateUserAction = async (_prev, formData)=>{
    const id = String(formData.get("id") ?? "");
    if (!id) return {
        error: {
            id: "ID required"
        }
    };
    const data = {};
    if (formData.get("name")) data.name = String(formData.get("name"));
    if (formData.get("email")) data.email = String(formData.get("email"));
    if (formData.get("phone")) data.phone = String(formData.get("phone"));
    try {
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateUser"])(id, data);
    } catch (e) {
        return {
            error: {
                general: e instanceof Error ? e.message : "Update failed"
            }
        };
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])("/users?tab=list&toast=" + encodeURIComponent("User updated (demo)"));
};
async function deleteUserAction(id) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteUser"])(id);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["revalidatePath"])("/");
}
;
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$validate$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ensureServerEntryExports"])([
    createUserAction,
    updateUserAction,
    deleteUserAction
]);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(createUserAction, "609ccebbbbff7570308eed64ff15191d5b8c71c811", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(updateUserAction, "60c79c0965dfb39aa7ab9ee69697cf771959d6cf10", null);
(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$server$2d$reference$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerServerReference"])(deleteUserAction, "406b62a1ab339318a86cf24b948b38c73456330edf", null);
}),"[project]/src/data/users.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createUser",
    ()=>createUser,
    "deleteUser",
    ()=>deleteUser,
    "getUser",
    ()=>getUser,
    "getUsers",
    ()=>getUsers,
    "updateUser",
    ()=>updateUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/users.ts [app-rsc] (ecmascript)");
;
;
const getUsers = async ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getUsers"])();
};
const getUser = async (id)=>{
    try {
        const user = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getUser"])(id);
        // JSONPlaceholder returns {} for non-existent users (not 404)
        return user?.id !== undefined ? user : null;
    } catch (e) {
        // Real backends return 404 → treat as not found
        if (e instanceof Error && /API 404/.test(e.message)) return null;
        throw e;
    }
};
const createUser = async (data)=>{
    // TODO: validate here (e.g., zod schema)
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createUser"])(data);
};
const updateUser = async (id, data)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["updateUser"])(id, data);
};
const deleteUser = async (id)=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$users$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["deleteUser"])(id);
};
}),"[project]/src/services/api.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "api",
    ()=>api
]);
const BASE = process.env.API_BASE_URL ?? "https://jsonplaceholder.typicode.com";
async function api(path, opts = {}) {
    const hasBody = opts.body !== undefined;
    const res = await fetch(`${BASE}${path}`, {
        ...opts,
        headers: {
            ...hasBody ? {
                "Content-Type": "application/json"
            } : {},
            ...opts.headers
        },
        cache: "no-store"
    });
    if (res.status === 204) return undefined;
    if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
    return res.json();
}
}),"[project]/src/services/users.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createUser",
    ()=>createUser,
    "deleteUser",
    ()=>deleteUser,
    "getUser",
    ()=>getUser,
    "getUsers",
    ()=>getUsers,
    "updateUser",
    ()=>updateUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/api.ts [app-rsc] (ecmascript)");
;
const getUsers = (signal)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["api"])("/users", {
        signal
    });
const getUser = (id, signal)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["api"])(`/users/${id}`, {
        signal
    });
const createUser = (data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["api"])("/users", {
        method: "POST",
        body: JSON.stringify(data)
    });
const updateUser = (id, data)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["api"])(`/users/${id}`, {
        method: "PUT",
        body: JSON.stringify({
            ...data,
            id
        })
    });
const deleteUser = (id)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$api$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["api"])(`/users/${id}`, {
        method: "DELETE"
    });
})];})()

//# sourceMappingURL=_13o4beywq3vm0._.js.map