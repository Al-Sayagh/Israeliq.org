// certificate.js - Génération de certificats

const Certificate = {
    generate() {
        // Check eligibility
        if (State.calculatePercentage() < Config.CERTIFICATE_THRESHOLD) {
            alert('You need at least 70% to generate a certificate.');
            return;
        }
        
        const name = State.userInfo.firstName && State.userInfo.lastName ? 
            `${State.userInfo.firstName} ${State.userInfo.lastName}` : 
            State.userInfo.firstName || 'Certificate Recipient';
            
        const date = new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        const score = State.calculateScore();
        const total = State.currentQuestions ? State.currentQuestions.length : 0;
        const percentage = State.calculatePercentage();
        const rank = State.getRank();
        const duration = State.calculateDuration();
        
        const certificateHTML = this.buildHTML(name, date, score, total, percentage, rank, duration);
        
        this.download(certificateHTML, name);
    },
    
    buildHTML(name, date, score, total, percentage, rank, duration) {
        const certificateId = `JWP-${Date.now().toString(36).toUpperCase()}`;
        
        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Certificate of Excellence - ${name}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;600;700;900&family=Playfair+Display:wght@400;700;900&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Heebo', sans-serif;
            background: linear-gradient(135deg, #001122 0%, #003366 50%, #0038b8 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        
        .certificate {
            background: white;
            width: 100%;
            max-width: 1000px;
            position: relative;
            box-shadow: 0 25px 80px rgba(0,0,0,0.3);
        }
        
        .certificate-border {
            background: linear-gradient(45deg, #0038b8 0%, #0048eb 25%, #0038b8 50%, #00216c 75%, #0038b8 100%);
            padding: 25px;
        }
        
        .certificate-inner {
            background: linear-gradient(135deg, #ffffff 0%, #fafbff 100%);
            padding: 50px;
            text-align: center;
        }
        
        .emblem {
            width: 120px;
            height: 120px;
            margin: 0 auto 25px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #0038b8, #0048eb);
            border-radius: 50%;
            box-shadow: 0 10px 30px rgba(0,56,184,0.3);
        }
        
        .emblem svg {
            width: 70px;
            height: 70px;
        }
        
        .org-title {
            font-family: 'Playfair Display', serif;
            color: #00216c;
            font-size: 20px;
            font-weight: 700;
            letter-spacing: 4px;
            margin-bottom: 8px;
            text-transform: uppercase;
        }
        
        .cert-title {
            font-family: 'Playfair Display', serif;
            color: #0038b8;
            font-size: 42px;
            font-weight: 900;
            letter-spacing: 2px;
            margin-bottom: 8px;
            position: relative;
        }
        
        .cert-title::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 50%;
            transform: translateX(-50%);
            width: 150px;
            height: 3px;
            background: linear-gradient(90deg, transparent, #FFD700, transparent);
        }
        
        .hebrew {
            font-size: 22px;
            color: #0038b8;
            margin-bottom: 8px;
            opacity: 0.9;
        }
        
        .creators {
            font-size: 14px;
            color: #666;
            font-weight: 500;
            letter-spacing: 1px;
            opacity: 0.8;
            margin-bottom: 30px;
        }
        
        .cert-text {
            font-size: 20px;
            color: #444;
            margin-bottom: 25px;
        }
        
        .recipient-name {
            font-family: 'Playfair Display', serif;
            font-size: 46px;
            color: #00216c;
            font-weight: 900;
            margin: 20px 0;
            padding: 25px 30px;
            background: linear-gradient(135deg, #f8f9fd, #ffffff);
            border: 2px solid #0038b8;
            border-radius: 8px;
            letter-spacing: 2px;
            box-shadow: 0 8px 25px rgba(0,56,184,0.1);
            position: relative;
        }
        
        .recipient-name::before,
        .recipient-name::after {
            content: '★';
            position: absolute;
            font-size: 22px;
            color: #FFD700;
            top: 50%;
            transform: translateY(-50%);
        }
        
        .recipient-name::before { left: 15px; }
        .recipient-name::after { right: 15px; }
        
        .achievement {
            font-size: 18px;
            color: #555;
            margin: 25px auto;
            line-height: 1.7;
            max-width: 650px;
        }
        
        .score-cards {
            display: flex;
            justify-content: center;
            gap: 30px;
            margin: 30px 0;
            flex-wrap: wrap;
        }
        
        .score-card {
            background: linear-gradient(135deg, #0038b8, #0048eb);
            color: white;
            padding: 20px 25px;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 8px 25px rgba(0,56,184,0.3);
            min-width: 140px;
        }
        
        .score-label {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 6px;
            opacity: 0.9;
            font-weight: 600;
        }
        
        .score-value {
            font-size: 28px;
            font-weight: 900;
            margin-bottom: 4px;
        }
        
        .rank-badge {
            display: inline-block;
            background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
            color: #00216c;
            padding: 18px 40px;
            font-size: 24px;
            font-weight: 900;
            letter-spacing: 3px;
            text-transform: uppercase;
            border-radius: 40px;
            box-shadow: 0 10px 30px rgba(255,215,0,0.4);
            border: 3px solid #00216c;
            margin: 25px 0;
        }
        
        .footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 40px;
            padding-top: 25px;
            border-top: 2px solid #e1e8f0;
        }
        
        .footer-item {
            text-align: center;
            flex: 1;
        }
        
        .footer-value {
            font-size: 16px;
            color: #00216c;
            margin-bottom: 10px;
            font-weight: 600;
        }
        
        .footer-line {
            width: 160px;
            height: 2px;
            background: linear-gradient(90deg, #0038b8, #0048eb);
            margin: 0 auto 6px;
        }
        
        .footer-label {
            font-size: 11px;
            color: #666;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: 600;
        }
        
        .seal {
            width: 100px;
            height: 100px;
            background: radial-gradient(circle, #0038b8 0%, #00216c 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 25px rgba(0,56,184,0.4);
            border: 3px solid #FFD700;
            flex-shrink: 0;
        }
        
        .seal svg {
            width: 60px;
            height: 60px;
            fill: white;
        }
        
        .security-id {
            position: absolute;
            bottom: 15px;
            right: 20px;
            font-family: 'Courier New', monospace;
            font-size: 9px;
            color: rgba(0,56,184,0.3);
        }
        
        @media print {
            body {
                background: white;
            }
            .certificate {
                box-shadow: none;
            }
        }
    </style>
</head>
<body>
    <div class="certificate">
        <div class="security-id">ID: ${certificateId}</div>
        
        <div class="certificate-border">
            <div class="certificate-inner">
                <div class="emblem">
                    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
                        <g transform="translate(60,60)">
                            <polygon points="0,-35 30,17.5 -30,17.5" fill="none" stroke="white" stroke-width="4"/>
                            <polygon points="0,35 -30,-17.5 30,-17.5" fill="none" stroke="white" stroke-width="4"/>
                        </g>
                    </svg>
                </div>
                
                <div class="org-title">Jewish Warrior Project</div>
                <div class="cert-title">Certificate of Excellence</div>
                <div class="hebrew">מדינת ישראל - תעודת הצטיינות</div>
                <div class="creators">Created by Zack and Ariel</div>
                
                <div class="cert-text">This is to certify that</div>
                
                <div class="recipient-name">${name}</div>
                
                <div class="achievement">
                    has successfully completed the Jewish Warrior Project Knowledge Assessment
                    with exceptional performance, demonstrating comprehensive understanding
                    of Israeli history, Jewish heritage, and contemporary challenges.
                </div>
                
                <div class="score-cards">
                    <div class="score-card">
                        <div class="score-label">Final Score</div>
                        <div class="score-value">${score}/${total}</div>
                    </div>
                    <div class="score-card">
                        <div class="score-label">Percentage</div>
                        <div class="score-value">${percentage}%</div>
                    </div>
                    <div class="score-card">
                        <div class="score-label">Time Taken</div>
                        <div class="score-value">${duration} min</div>
                    </div>
                </div>
                
                <div class="rank-badge">${rank.name}</div>
                
                <div class="achievement">
                    "${rank.description}"
                </div>
                
                <div class="footer">
                    <div class="footer-item">
                        <div class="footer-value">${date}</div>
                        <div class="footer-line"></div>
                        <div class="footer-label">Date of Completion</div>
                    </div>
                    
                    <div class="seal">
                        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
                            <g transform="translate(60,60)">
                                <polygon points="0,-35 30,17.5 -30,17.5" fill="none" stroke="white" stroke-width="3"/>
                                <polygon points="0,35 -30,-17.5 30,-17.5" fill="none" stroke="white" stroke-width="3"/>
                            </g>
                        </svg>
                    </div>
                    
                    <div class="footer-item">
                        <div class="footer-value">Jewish Warrior Project</div>
                        <div class="footer-line"></div>
                        <div class="footer-label">Certifying Authority</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`;
    },
    
    download(html, name) {
        try {
            const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `Certificate_${name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.html`;
            a.style.display = 'none';
            document.body.appendChild(a);
            
            a.click();
            
            setTimeout(() => {
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            }, 100);
            
        } catch (error) {
            console.error('Download failed:', error);
            
            // Fallback: open in new window
            try {
                const newWindow = window.open('', '_blank');
                newWindow.document.write(html);
                newWindow.document.close();
                alert('Certificate opened in new window. Use Ctrl+S (or Cmd+S on Mac) to save it.');
            } catch (e) {
                alert('Could not generate certificate. Please try again.');
            }
        }
    }
};

// Export for global use
window.Certificate = Certificate;