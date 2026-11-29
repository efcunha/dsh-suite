export function approvalPolicy(ctx, execution) {
    try {
        const service = (ctx.get ? ctx.get('approval') : ctx.approval);
        const session = execution?.agent?.session;
        const policy = (session === undefined ? undefined : (service?.effectivePolicy?.(session) ?? service?.overrideOf?.(session))) ?? service?.config?.policy;
        return policy === 'ask' || policy === 'never' ? policy : 'unknown';
    }
    catch {
        return 'unknown';
    }
}
export function approvalProblem(policy, setting) {
    if (policy === 'ask')
        return undefined;
    if (policy === 'never')
        return 'O plugin exige confirmação, mas a política de aprovação da sessão atual é never e não permite perguntar; a operação não foi executada. Mude para um modo que permita perguntar, ou defina explicitamente ' + setting + '=false / Confirmation is required but this session cannot ask; no action was performed.';
    return 'Não foi possível ler a política de aprovação do host; a operação não foi executada. Verifique o serviço de aprovação do DSH ou a configuração do plugin / Host approval policy unavailable; no action was performed.';
}
