<script setup>
definePageMeta({ layout: false, auth: false });
useHead({ title: 'เข้าสู่ระบบ | MSU-PA ระบบประเมินผลการปฏิบัติราชการ' });
const { status, signIn } = useAuth();
const route = useRoute();
const base = (useRuntimeConfig().app.baseURL || '/').replace(/\/$/, '');
const busy = ref(false);
const error = ref(route.query.error ? 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่' : '');
watch(status, value => { if (value === 'authenticated') navigateTo('/', { replace: true }); }, { immediate: true });
async function login() {
    if (busy.value) return;
    busy.value = true;
    error.value = '';
    try { await signIn('erpauth', { callbackUrl: `${base}/` }); }
    catch { error.value = 'ไม่สามารถเชื่อมต่อระบบเข้าสู่ระบบได้ กรุณาลองใหม่'; busy.value = false; }
}
</script>

<template>
    <main class="pa-welcome">
        <section class="pa-brand">
            <header class="pa-heading">
                <img :src="`${base}/images/MSU-logo.png`" alt="ตรามหาวิทยาลัยมหาสารคาม" />
                <div>
                    <small>MAHASARAKHAM UNIVERSITY</small>
                    <strong>MSU-<span>PA</span></strong>
                    <div class="pa-full-name pa-full-name-header"><span class="pa-full-msu">MSU</span> <span><span class="pa-full-initial">P</span>erformance</span> <span><span class="pa-full-initial">A</span>ppraisal</span></div>
                    <p>ระบบประเมินผลการปฏิบัติราชการ</p>
                </div>
            </header>
            <div class="pa-intro">
                <div class="pa-mark pa-mark-large"><img :src="`${base}/images/MSUlogo03.png`" alt="Mahasarakham University" /><img class="pa-wordmark" :src="`${base}/images/MSUlogo03.png`" alt="" aria-hidden="true" /></div>
                <div class="pa-full-name"><span class="pa-full-msu">MSU</span> <span><span class="pa-full-initial">P</span>erformance</span> <span><span class="pa-full-initial">A</span>ppraisal</span></div>
                <h1>ระบบประเมินผลการปฏิบัติราชการ</h1><p>มหาวิทยาลัยมหาสารคาม</p>
                <div class="pa-features"><span>บันทึกข้อตกลงการปฏิบัติงาน</span><span>ประเมินผลการปฏิบัติราชการ</span><span>ติดตามผลการประเมิน</span></div>
            </div>
            <footer>มหาวิทยาลัยมหาสารคาม · MSU-PA</footer>
        </section>
        <section class="pa-login">
            <div class="pa-login-content">
                <img class="pa-welcome-emblem" :src="`${base}/images/MSU-logo.png`" alt="มหาวิทยาลัยมหาสารคาม" />
                <h2>ยินดีต้อนรับเข้าสู่ระบบ</h2><p>เข้าสู่ระบบเพื่อประเมินผลการปฏิบัติราชการ</p>
                <p v-if="route.query.timeout" class="pa-message" role="status">หมดเวลาการใช้งาน กรุณาเข้าสู่ระบบอีกครั้ง</p>
                <p v-if="error" class="pa-error" role="alert">{{ error }}</p>
                <button class="pa-login-button" :disabled="busy || status !== 'unauthenticated'" @click="login">
                    <i :class="busy ? 'pi pi-spin pi-spinner' : 'pi pi-shield'" aria-hidden="true"></i>
                    <span><strong>{{ busy ? 'กำลังไปยังระบบ ERP-MSU…' : 'เข้าสู่ระบบด้วยบัญชี ERP-MSU' }}</strong><small>ใช้ชื่อผู้ใช้และรหัสผ่านเดียวกับระบบสลิปเงินเดือน</small></span>
                    <i class="pi pi-arrow-right" aria-hidden="true"></i>
                </button>
                <p class="pa-note">สำหรับบุคลากรมหาวิทยาลัยมหาสารคาม</p>
            </div>
        </section>
    </main>
</template>

<style scoped>
.pa-full-name{display:flex;flex-wrap:wrap;justify-content:center;gap:0 7px;font-size:clamp(22px,2.2vw,32px);font-weight:700;line-height:1.4;color:#777777;margin:0 0 12px}
.pa-full-name.pa-full-name-header{justify-content:flex-start;gap:0 5px;font-size:16px;line-height:1.5;margin:3px 0 0}
.pa-full-name .pa-full-msu{color:#FFC12D}
.pa-full-name .pa-full-initial{color:#00749B}
.pa-welcome-emblem{display:block;width:110px;height:145px;object-fit:contain;margin:0 auto 24px}
.pa-welcome{min-height:100dvh;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(380px,1fr);background:#fff;color:#454256}
.pa-brand{padding:32px;display:flex;flex-direction:column;background:linear-gradient(140deg,#fff0bf 0%,#fffbee 65%,#fff3ce 100%)}
.pa-heading{display:flex;align-items:center;gap:12px}.pa-heading img{width:48px;height:58px;object-fit:contain;background:white;padding:4px;border-radius:8px}.pa-heading small{font-size:10px;font-weight:700;letter-spacing:.4px}.pa-heading strong{display:block;font-size:24px;line-height:1.2}.pa-heading strong span{color:#b58c00}.pa-heading p{font-size:11px;margin:3px 0}
.pa-intro{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px 0}.pa-mark{position:relative;width:260px;max-width:100%;margin:0 auto 24px}.pa-mark-large{width:min(85%,480px);margin-bottom:48px}.pa-mark img{display:block;width:100%;height:auto}.pa-mark .pa-wordmark{position:absolute;inset:0;height:100%;clip-path:inset(70% 0 0 0);filter:brightness(0);pointer-events:none}
h1{font-size:28px;line-height:1.5;margin:0}h2{font-size:25px;line-height:1.5;margin:0}.pa-intro p,.pa-login-content>p{color:#767181;line-height:1.7}.pa-features{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:28px;max-width:520px}.pa-features span{border:1px solid #e8d7a5;border-radius:24px;padding:10px 16px;background:#ffffffb3;font-size:13px}.pa-brand footer{text-align:center;font-size:12px;color:#85889a}
.pa-login{display:flex;align-items:center;justify-content:center;padding:40px}.pa-login-content{width:100%;max-width:440px;text-align:center}.pa-login-button{display:flex;align-items:center;gap:18px;width:100%;margin-top:28px;padding:22px;border:1px solid #e5d29a;border-radius:10px;background:linear-gradient(110deg,#fffcf4,#f6eacb);color:#54452a;cursor:pointer;font:inherit;box-shadow:0 4px 18px #80621d12}.pa-login-button span{flex:1;text-align:left}.pa-login-button strong{display:block;font-size:16px}.pa-login-button small{display:block;line-height:1.6;margin-top:6px;color:#766c5c}.pa-login-button>i{font-size:22px;color:#af8117}.pa-login-button:hover:not(:disabled){background:#f3e4b9}.pa-login-button:focus-visible{outline:3px solid #c9a442;outline-offset:3px}.pa-login-button:disabled{opacity:.65;cursor:wait}.pa-note{font-size:13px;margin-top:22px}.pa-login-content .pa-error{background:#fff1f2;color:#b42318;padding:12px;border-radius:8px}.pa-message{background:#fff7dc;padding:12px;border-radius:8px}
@media(max-width:900px){.pa-welcome{grid-template-columns:1fr}.pa-brand{padding:24px}.pa-intro{padding:35px 0}.pa-mark-large,.pa-brand footer{display:none}h1{font-size:24px}.pa-login{padding:36px 24px}}
</style>
