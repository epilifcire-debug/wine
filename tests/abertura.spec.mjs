// Abertura com o bulldog. Supabase simulado; não toca no banco.
// 1. VITE_SUPABASE_URL=http://127.0.0.1:9911 VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_teste NITRO_PRESET=node-server npm run build
// 2. PORT=8099 node .output/server/index.mjs
// 3. npx playwright test tests/abertura.spec.mjs (precisa de @playwright/test, fora do package.json)
import { test, expect } from "@playwright/test";
test.use({ viewport: { width: 375, height: 740 }, serviceWorkers: "block" });
const B="http://127.0.0.1:8099";
const b64=o=>Buffer.from(JSON.stringify(o)).toString("base64url");
const U={id:"11111111-1111-1111-1111-111111111111",aud:"authenticated",role:"authenticated",email:"teste@exemplo.com",app_metadata:{},user_metadata:{},created_at:"2026-01-01T00:00:00Z"};
const S=(u=U)=>{const exp=Math.floor(Date.now()/1000)+3600;return{access_token:`${b64({alg:"HS256",typ:"JWT"})}.${b64({sub:u.id,exp,role:"authenticated"})}.c2ln`,refresh_token:"r",token_type:"bearer",expires_in:3600,expires_at:exp,user:u}};
async function prepara(page,{user=U,demora=0,travado=false,senhaErrada=false,semUser=false,papel="aluno"}={}){
  const erros=[];page.on("pageerror",e=>erros.push(e.message));page.on("console",m=>{if(m.type()==="error"&&/hydrat|did not match|removeChild/i.test(m.text()))erros.push(m.text())});
  await page.route(/fonts\.|accounts\.google/,r=>r.abort());
  await page.route("http://127.0.0.1:9911/**",async r=>{const u=r.request().url(),h={"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"};
    if(r.request().method()==="OPTIONS")return r.fulfill({status:204,headers:h});
    const j=(b,s=200)=>r.fulfill({status:s,headers:h,json:b});
    if(u.includes("/auth/v1/token"))return senhaErrada||u.includes("refresh_token")?j({code:400,error_code:"invalid_credentials",msg:"Invalid login credentials"},400):j(S(user));
    if(u.includes("/auth/v1/user")){if(travado)return;await new Promise(o=>setTimeout(o,demora));return semUser?j({code:403,error_code:"session_not_found",msg:"x"},403):j(user)}
    if(u.includes("/auth/v1/logout"))return j({});
    const um=(r.request().headers().accept||"").includes("vnd.pgrst.object");
    if(u.includes("/profiles"))return j(um?{id:U.id,nome:"Pessoa Teste",telefone:"79999990000",foto_url:null,username:"teste"}:[{id:U.id,nome:"Pessoa Teste",telefone:"79999990000"}]);
    if(u.includes("/user_roles"))return j([{role:papel}]);
    if(u.includes("/alunos"))return j(um?{id:"a1",nome:"Pessoa Teste",telefone:"79999990000",plano_id:"p1"}:[]);
    return j(um?null:[]);});
  return erros;
}
const logado=(page,s=S())=>page.addInitScript(s=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem("sb-127-auth-token",JSON.stringify(s))}},s);
const some=(page,t=6000)=>expect(page.locator(".abertura")).toHaveCount(0,{timeout:t});
async function entra(page){await page.goto(B+"/auth");await page.waitForLoadState("networkidle");await expect(page.locator(".abertura")).toHaveCount(0);await page.fill("#email","teste@exemplo.com");await page.fill("#senha","123456");await page.click("button[type=submit]")}
const painel=page=>expect(page.getByRole("heading",{name:/Pessoa/})).toBeVisible();

test("login: bulldog cobre e abre no painel",async({page})=>{const e=await prepara(page,{demora:900});await entra(page);
  await expect(page.locator(".abertura-entrar")).toBeVisible();await page.waitForTimeout(900);
  await page.waitForSelector(".abertura canvas");await page.waitForTimeout(300);
  await some(page);await expect(page).toHaveURL(/\/app/);await painel(page);expect(e).toEqual([])});
test("senha errada: sem bulldog",async({page})=>{await prepara(page,{senhaErrada:true});await entra(page);await expect(page.getByText(/incorretos/)).toBeVisible();await expect(page.locator(".abertura")).toHaveCount(0)});
for(const [n,c] of [["/app","/app"],["página inicial (ícone do celular)","/"],["outra tela","/agenda"]])
test("já logado em "+n,async({page})=>{const e=await prepara(page,{demora:1500});await logado(page);await page.goto(B+c);
  await expect(page.locator("#abertura")).toBeVisible();await page.waitForTimeout(800);
  await expect(page.locator("#abertura")).toBeVisible();await some(page);await expect(page).toHaveURL(c==="/agenda"?/agenda/:/\/app/);if(c!=="/agenda")await painel(page);
  await page.reload();await expect(page.locator("#abertura")).toBeVisible();await some(page);expect(e).toEqual([])});
test("visitante não vê",async({page})=>{const e=await prepara(page);await page.goto(B+"/");await expect(page.locator(".abertura")).toHaveCount(0);await page.waitForTimeout(500);await expect(page.locator("h1").first()).toBeVisible();expect(e).toEqual([])});
test("sessão vencida: vai para o login",async({page})=>{await prepara(page);await logado(page,{...S(),expires_at:1000,expires_in:-1});await page.goto(B+"/");await expect(page).toHaveURL(/auth/,{timeout:20000});await some(page);await expect(page.locator("#email")).toBeVisible()});
test("sessão apagada no servidor",async({page})=>{await prepara(page,{semUser:true});await logado(page);await page.goto(B+"/app");await expect(page).toHaveURL(/auth/);await some(page);await expect(page.locator("#email")).toBeVisible()});
test("senha provisória: troca a senha",async({page})=>{const e=await prepara(page,{user:{...U,app_metadata:{trocar_senha:true}}});await entra(page);await some(page);await expect(page).toHaveURL(/reset-password/);await expect(page.locator("input[type=password]").first()).toBeVisible();expect(e).toEqual([])});
test("servidor travado: oferece tentar de novo",async({page})=>{test.setTimeout(40000);await prepara(page,{travado:true});await logado(page);await page.goto(B+"/app");await page.waitForTimeout(5000);await expect(page.getByText("Tentar de novo")).toBeVisible({timeout:9000});});
test("404 logado",async({page})=>{await prepara(page);await logado(page);await page.goto(B+"/nao-existe");await some(page);await expect(page.getByText("Página não encontrada")).toBeVisible()});
test("privacidade logado: sem bulldog",async({page})=>{await prepara(page);await logado(page);await page.goto(B+"/privacidade");await expect(page.locator(".abertura")).toHaveCount(0)});
test("menos movimento",async({page})=>{await page.emulateMedia({reducedMotion:"reduce"});const e=await prepara(page,{demora:1200});await logado(page);await page.goto(B+"/app");await expect(page.locator("#abertura")).toBeVisible();await some(page);await painel(page);expect(e).toEqual([])});
test("computador",async({page})=>{await page.setViewportSize({width:1366,height:768});await prepara(page,{demora:1500});await logado(page);await page.goto(B+"/app");await page.waitForTimeout(1600);await some(page);await painel(page)});
test("admin cai na administração",async({page})=>{const e=await prepara(page,{papel:"admin",demora:900});await entra(page);await page.waitForSelector(".abertura canvas");await expect(page).toHaveURL(/admin/);await some(page);expect(e).toEqual([])});
test("aberturas repetidas não deixam sobra",async({page})=>{const e=await prepara(page,{demora:500});await logado(page);await page.goto(B+"/app");for(let i=0;i<4;i++){await page.waitForTimeout(150+i*200);await page.reload()}await some(page);await painel(page);expect(e).toEqual([])});
