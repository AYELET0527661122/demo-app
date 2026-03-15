# Demo App – Fullstack על AWS EC2

פרויקט Fullstack פשוט: **React + Node.js** רץ על **AWS EC2** עם **nginx** ו-**CI/CD אוטומטי**.

---

## מבנה הפרויקט

```
demo-app/
├── backend/
│   ├── index.js          # שרת Node.js על פורט 4000
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # קומפוננטה ראשית
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .github/
│   └── workflows/
│       └── deploy.yml    # CI/CD אוטומטי
├── nginx.conf            # הגדרות nginx לעיון
└── node-service.service  # קובץ service לעיון
```

---

## התקנה על השרת (EC2)

### 1. התחברות SSH
```bash
ssh -i "path/to/key.pem" ubuntu@<EC2_IP>
```

### 2. התקנות בסיסיות
```bash
sudo apt update
sudo apt install -y npm nginx
sudo npm install -g @angular/cli
```

### 3. שכפול הפרויקט
```bash
git clone https://github.com/<YOUR_USERNAME>/demo-app.git ~/demo-app
```

### 4. הרצת Backend כ-Service
```bash
# העתק את קובץ ה-service
sudo cp ~/demo-app/node-service.service /etc/systemd/system/node-service.service

# הפעל את ה-service
sudo systemctl daemon-reload
sudo systemctl enable node-service
sudo systemctl start node-service

# בדוק שעובד
sudo systemctl status node-service
```

### 5. Build והעלאת Frontend
```bash
cd ~/demo-app/frontend
npm install
npm run build
sudo cp -r dist/* /var/www/html/
```

### 6. הגדרת nginx
```bash
sudo nano /etc/nginx/sites-available/default
```
הוסף לפני `location /`:
```nginx
location /api {
    proxy_pass http://localhost:4000;
}
```
```bash
sudo systemctl restart nginx
```

### 7. בדיקה
גשי ל: `http://<EC2_IP>` – האתר אמור להציג את ההודעה מהשרת.

---

## הגדרת CI/CD (GitHub Actions)

### א. יצירת SSH Key בשרת
```bash
ssh-keygen -t rsa -b 4096 -C "github-actions" -f ~/.ssh/github_actions_key
cat ~/.ssh/github_actions_key.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
cat ~/.ssh/github_actions_key   # העתק את זה ל-GitHub Secret
```

### ב. הוספת Secrets בגיטהאב
Settings → Secrets → Actions → New repository secret:

| שם | ערך |
|---|---|
| `EC2_HOST` | ה-IP של השרת |
| `EC2_USER` | `ubuntu` |
| `EC2_SSH_KEY` | תוכן המפתח הפרטי |

### ג. איך זה עובד?
כל `git push` לבראנץ' `main` יגרום ל-GitHub להתחבר לשרת ולהריץ את כל הפקודות אוטומטית.
