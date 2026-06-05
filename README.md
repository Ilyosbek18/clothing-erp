# UzCloth — Kiyim-Kechak Ulgurji Savdo Platformasi

Node.js + Express + EJS bilan qurilgan kiyim-kechak ulgurji savdo sayti.
AWS EC2 bulut serverida joylashtirilgan.

## Lokal ishga tushirish

```bash
npm install
npm start
# http://localhost:3000 da ochiladi
```

## AWS EC2 ga deploy qilish (qadamma-qadam)

### 1. EC2 serveriga SSH ulanish
```bash
chmod 400 key.pem
ssh -i "key.pem" ubuntu@YOUR_ELASTIC_IP
```

### 2. Server sozlash
```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git nginx
sudo npm install -g pm2
```

### 3. Loyihani yuklash
```bash
sudo mkdir -p /var/www/clothing-erp
sudo chown ubuntu:ubuntu /var/www/clothing-erp
cd /var/www/clothing-erp
git clone https://github.com/YOUR_USERNAME/clothing-erp.git .
npm install --production
```

### 4. PM2 bilan ishga tushirish
```bash
pm2 start app.js --name clothing-erp
pm2 startup
pm2 save
```

### 5. Nginx sozlash
```bash
sudo nano /etc/nginx/sites-available/clothing-erp
```
Quyidagini yozing:
```nginx
server {
    listen 80;
    server_name YOUR_DOMAIN.duckdns.org;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/clothing-erp /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl restart nginx
```

### 6. SSL sertifikat
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d YOUR_DOMAIN.duckdns.org
```

### 7. Firewall
```bash
sudo ufw allow 22 && sudo ufw allow 80 && sudo ufw allow 443
sudo ufw enable
```

## Texnologiyalar
- **Backend:** Node.js, Express.js
- **Template:** EJS
- **Server:** Nginx (reverse proxy)
- **Process:** PM2
- **Cloud:** AWS EC2 (Ubuntu 24.04)
- **CI/CD:** GitHub Actions
- **SSL:** Let's Encrypt (Certbot)
