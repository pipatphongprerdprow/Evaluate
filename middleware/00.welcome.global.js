export default defineNuxtRouteMiddleware(async (to) => {
    if (/^\/auth\/(login|logout)\/?$/i.test(to.path) || /^\/callback\/?$/i.test(to.path)) return;
    const { status, getSession } = useAuth();
    if (status.value === 'loading') await getSession();
    if (status.value !== 'authenticated') {
        return navigateTo({ path: '/auth/Login', query: to.query.timeout ? { timeout: to.query.timeout } : {} }, { replace: true });
    }
});
