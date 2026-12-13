import json, urllib.request, urllib.error, http.cookiejar, hmac, hashlib, time, sys
B="http://127.0.0.1:8890"
class C:
    def __init__(s): s.cj=http.cookiejar.CookieJar(); s.op=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(s.cj)); s.csrf=None
    def req(s,m,p,d=None,hdr=None,raw=None,csrf=True):
        h={"Content-Type":"application/json"}; h.update(hdr or {})
        if m=="POST" and csrf and s.csrf: h["X-CSRF-Token"]=s.csrf
        data=raw if raw is not None else (json.dumps(d).encode() if d is not None else None)
        r=urllib.request.Request(B+p,data=data,method=m,headers=h)
        try:
            x=s.op.open(r); return x.status,json.loads(x.read() or b"{}"),x.headers
        except urllib.error.HTTPError as e:
            t=e.read()
            try: j=json.loads(t)
            except Exception: j={"raw":t[:100]}
            return e.code,j,e.headers
    def boot(s):
        c,j,_=s.req("GET","/api/csrf"); s.csrf=j["csrf"]
ok=0; bad=0
def chk(name,cond,info=""):
    global ok,bad
    if cond: ok+=1; print("OK  ",name)
    else: bad+=1; print("FAIL",name,info)
a=C(); a.boot()
c,j,_=a.req("POST","/api/register",{"pseudo":"Dan","password":"motdepasse1"},csrf=False); chk("register sans CSRF refusé",c==403,(c,j))
c,j,h=a.req("POST","/api/register",{"pseudo":"Dan","password":"motdepasse1"}); chk("register ok",c==201 and j["user"]["pseudo"]=="Dan",(c,j))
a.csrf=j.get("csrf",a.csrf)
chk("cookie HttpOnly+SameSite", any("HttpOnly" in x and "SameSite=Lax" in x for x in h.get_all("Set-Cookie") or []), h.get_all("Set-Cookie"))
c,j,_=a.req("GET","/api/me"); chk("me connecté",c==200 and j["user"]["pseudo"]=="Dan")
b=C(); b.boot()
c,j,_=b.req("POST","/api/register",{"pseudo":"dan","password":"motdepasse1"}); chk("pseudo doublon (insensible casse)",c==409,(c,j))
c,j,_=b.req("POST","/api/register",{"pseudo":"Zoé","password":"court"}); chk("mot de passe trop court",c==422,(c,j))
c,j,_=b.req("POST","/api/register",{"pseudo":"<script>x","password":"motdepasse1"}); chk("pseudo avec <script> refusé",c==422,(c,j))
c,j,_=b.req("POST","/api/register",{"pseudo":"Administrateur","password":"motdepasse1"}); chk("pseudo réservé refusé",c==422,(c,j))
c,j,_=b.req("POST","/api/login",{"pseudo":"Dan' OR '1'='1","password":"x"}); chk("injection SQL login => 401",c==401,(c,j))
c,j,_=b.req("POST","/api/login",{"pseudo":"Dan","password":"mauvais"}); chk("mauvais mot de passe 401",c==401)
c,j,_=b.req("POST","/api/login",{"pseudo":"Dan","password":"motdepasse1"},hdr={"Origin":"https://evil.example"}); chk("origine étrangère refusée",c==403,(c,j))
c,j,_=b.req("POST","/api/login",{"pseudo":"Dan","password":"motdepasse1"}); chk("login ok",c==200,(c,j)); b.csrf=j.get("csrf",b.csrf)
c,j,_=a.req("POST","/api/profile",{"bio":"Salut","links":{"instagram":"javascript:alert(1)"}}); chk("lien javascript: refusé",c==422,(c,j))
c,j,_=a.req("POST","/api/profile",{"links":{"instagram":"https://evil.com/x"}}); chk("lien instagram hors domaine refusé",c==422,(c,j))
c,j,_=a.req("POST","/api/profile",{"bio":"Salut","avatar":2,"links":{"instagram":"https://www.instagram.com/dan","tiktok":"tiktok.com/@dan"}}); chk("profil + liens ok",c==200 and j["links"]["tiktok"].startswith("https://"),(c,j))
c,j,_=a.req("POST","/api/profile",{"avatar":15}); chk("avatar verrouillé refusé",c==403,(c,j))
c,j,_=a.req("POST","/api/result",{"role":"civil","won":True,"players":5}); chk("résultat compté (40 xp)",c==200 and j["points"]==40,(c,j))
c,j,_=a.req("POST","/api/result",{"role":"civil","won":True,"players":5}); chk("2e résultat immédiat limité",c==429,(c,j))
c,j,_=a.req("POST","/api/result",{"role":"hacker","won":True,"players":5}); chk("rôle invalide refusé",c==422,(c,j))
c,j,_=a.req("POST","/api/result",{"role":"civil","won":True,"players":2}); chk("moins de 3 joueurs refusé",c==422,(c,j))
c,j,_=C().req("POST","/api/result",{"role":"civil","won":True,"players":5},hdr={"X-CSRF-Token":"x"}); chk("résultat sans session refusé",c in (401,403),(c,j))
c,j,_=a.req("GET","/api/leaderboard?period=month"); chk("classement mois",c==200 and j["rows"][0]["pseudo"]=="Dan" and j["rows"][0]["points"]==40,(c,j))
c,j,_=a.req("GET","/api/leaderboard?period=all&limit=9999"); chk("classement global borné",c==200 and len(j["rows"])<=100)
c,j,_=a.req("GET","/api/potm"); chk("joueur du mois répond",c==200 and "leader" in j,(c,j))
c,j,_=a.req("POST","/api/rooms/open",{"code":"ab12","name":"Salon de Dan","max":8,"players":2,"voice":True}); chk("ouvrir salon",c==200,(c,j))
c,j,_=a.req("POST","/api/rooms/open",{"code":"../etc","name":"x"}); chk("code salon invalide refusé",c==422,(c,j))
c,j,_=a.req("GET","/api/rooms"); chk("liste salons",c==200 and j["rooms"][0]["code"]=="AB12" and j["rooms"][0]["host"]=="Dan",(c,j))
# Stripe webhook
payload=json.dumps({"id":"evt_1","type":"checkout.session.completed","data":{"object":{"client_reference_id":"1","payment_status":"paid","mode":"subscription","customer":"cus_123"}}}).encode()
def sig(p,secret="whsec_test123",t=None):
    t=t or int(time.time()); return "t=%d,v1=%s"%(t,hmac.new(secret.encode(),(str(t)+".").encode()+p,hashlib.sha256).hexdigest())
c,j,_=a.req("POST","/api/stripe-webhook",raw=payload,hdr={"Stripe-Signature":"t=1,v1=abc"}); chk("webhook signature fausse refusée",c==400,(c,j))
c,j,_=a.req("POST","/api/stripe-webhook",raw=payload,hdr={"Stripe-Signature":sig(payload,t=int(time.time())-4000)}); chk("webhook trop ancien refusé",c==400,(c,j))
c,j,_=a.req("POST","/api/stripe-webhook",raw=payload,hdr={"Stripe-Signature":sig(payload)}); chk("webhook valide",c==200,(c,j))
c,j,_=a.req("GET","/api/me"); chk("Incognito+ activé par webhook",j["user"]["plus"] is True,(c,j))
c,j,_=a.req("POST","/api/stripe-webhook",raw=payload,hdr={"Stripe-Signature":sig(payload)}); chk("webhook rejoué ignoré",c==200 and j.get("duplicate"),(c,j))
c,j,_=a.req("GET","/api/inexistant"); chk("route inconnue 404",c==404)
c,j,_=a.req("POST","/api/login",raw=b"{pas du json",hdr={}); chk("JSON invalide refusé",c in (400,403),(c,j))
c,j,_=a.req("POST","/api/logout",{}); chk("logout",c==200)
c,j,_=a.req("GET","/api/me"); chk("déconnecté",j["user"] is None)
# limitation de débit sur le login
codes=[]
r=C(); r.boot()
for i in range(10): codes.append(r.req("POST","/api/login",{"pseudo":"Victime","password":"x%d"%i})[0])
chk("limite de tentatives (429 atteint)",429 in codes,codes)
print("\n%d OK, %d échecs"%(ok,bad)); sys.exit(1 if bad else 0)
