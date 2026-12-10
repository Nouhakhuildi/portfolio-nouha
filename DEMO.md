# Mise en ligne et vidéo démo

## 1. n8n gratuit en local + URL publique
docker run -it --rm -p 5678:5678 -e GEMINI_API_KEY=xxx -e TELEGRAM_CHAT_ID=xxx -v n8n_data:/home/node/.n8n n8nio/n8n
cloudflared tunnel --url http://localhost:5678   # donne https://xxxx.trycloudflare.com
(ajouter WEBHOOK_URL=https://xxxx.trycloudflare.com au docker run pour que n8n affiche la bonne URL)
Importer les 2 JSON, brancher Telegram (BotFather) et Gmail, puis ACTIVER les workflows.
Webhooks : <URL>/webhook/recruteur et <URL>/webhook/pitch

## 2. Site
Renseigner HOOK_CONTACT et HOOK_PITCH dans index.html, pousser sur GitHub, importer le repo dans Vercel.

## 3. Script vidéo (2 min)
0:00 Desktop : le terminal passe au vert, scroll des projets (Quality Score).
0:30 Mobile (DevTools ou téléphone) : même parcours.
0:50 Automatisation 1 : remplir le formulaire, montrer la notif Telegram et l'email de réponse.
1:20 Automatisation 2 : poser une question à l'assistant, puis coller une offre pour un pitch.
1:45 Montrer `npm test` : 5 tests passent. Conclure sur le lien GitHub.
