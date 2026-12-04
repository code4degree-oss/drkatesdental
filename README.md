# Dr. Kate’s Dental Care & Implant Centre

## Run locally

Extract this ZIP, then open a terminal in the extracted folder containing this README and the dist folder. The site uses plain HTML, CSS and JavaScript. The files in dist are both the editable source and the ready-to-host website.

On Windows with Python 3 installed:

    py -m http.server 8000 --bind 127.0.0.1 --directory dist

On Linux or macOS with Python 3 installed:

    python3 -m http.server 8000 --bind 127.0.0.1 --directory dist

Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C in the terminal to stop the local server.

## Deploy to a fresh Ubuntu server with Nginx

Upload the ZIP to your server using SFTP or scp. For example, from the local directory containing the ZIP, replace USER and SERVER_IP with your SSH login details:

    scp Dr-Kates-Dental-Website.zip USER@SERVER_IP:~/

On the server:

    sudo apt update
    sudo apt install -y nginx unzip
    unzip ~/Dr-Kates-Dental-Website.zip -d ~/dr-kates-site
    sudo install -d -m 755 /var/www/html
    sudo cp -R ~/dr-kates-site/dist/. /var/www/html/
    sudo nginx -t
    sudo systemctl enable --now nginx

Open http://SERVER_IP/ in your browser. This example uses Ubuntu’s default Nginx document root on a fresh server. Allow inbound TCP port 80 in your server’s firewall or hosting panel for HTTP access. For a domain launch, point your domain at the server, configure the domain in Nginx, and enable HTTPS for it.

## Other hosting panels

Upload the contents of dist into the website’s document root (often public_html). index.html, style.css, app.js and the assets folder should sit alongside each other. Keep the README outside the public web root.

## Edit the website

- dist/index.html contains the clinic information, doctor profiles, review excerpts, navigation and contact links.
- dist/style.css controls the colours, layout, responsive breakpoints and Buddha background.
- dist/app.js controls the appointment dialog, WhatsApp message, treatment details and mobile navigation.
- dist/assets contains the logo and all three WebP images, including the stock banner photograph of the male dentist.

The site needs no build command, Node.js process, database, API keys or environment file. WhatsApp appointment requests open a draft for the visitor to send. Google Maps, review links and WhatsApp require internet access. The listed reviews are a snapshot.

The original platform hosting manifest is included in .openai/hosting.json for completeness. Only dist is needed for self-hosting.
