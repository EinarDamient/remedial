      // ===== INISIALISASI CANVAS =====
        // Mendapatkan referensi ke semua elemen canvas
        const canvas = document.getElementById('coordinateCanvas');
        const ctx = canvas.getContext('2d');
        const transCanvas = document.getElementById('translationCanvas');
        const transCtx = transCanvas.getContext('2d');
        const dilCanvas = document.getElementById('dilationCanvas');
        const dilCtx = dilCanvas.getContext('2d');
        const rotCanvas = document.getElementById('rotationCanvas');
        const rotCtx = rotCanvas.getContext('2d');
        
        // Mengatur ukuran canvas
        canvas.width = 600;
        canvas.height = 500;
        transCanvas.width = 600;
        transCanvas.height = 500;
        dilCanvas.width = 600;
        dilCanvas.height = 500;
        rotCanvas.width = 600;
        rotCanvas.height = 500;

        // ===== VARIABEL GLOBAL =====
        // Mendapatkan referensi ke elemen dropdown dan grup input
        const reflectionType = document.getElementById('reflectionType');
        const customPointGroup = document.getElementById('customPointGroup');
        const lineXGroup = document.getElementById('lineXGroup');
        const lineYGroup = document.getElementById('lineYGroup');
        const dilationCenter = document.getElementById('dilationCenter');
        const dilCustomCenter = document.getElementById('dilCustomCenter');
        const rotationCenter = document.getElementById('rotationCenter');
        const rotCustomCenter = document.getElementById('rotCustomCenter');

        // ===== EVENT LISTENERS =====
        // Menambahkan event listener untuk perubahan jenis refleksi
        reflectionType.addEventListener('change', function() {
            customPointGroup.classList.toggle('hidden', this.value !== 'custom');
            lineXGroup.classList.toggle('hidden', this.value !== 'lineX');
            lineYGroup.classList.toggle('hidden', this.value !== 'lineY');
        });

        // Menambahkan event listener untuk perubahan pusat dilatasi
        dilationCenter.addEventListener('change', function() {
            dilCustomCenter.classList.toggle('hidden', this.value !== 'custom');
        });

        // Menambahkan event listener untuk perubahan pusat rotasi
        rotationCenter.addEventListener('change', function() {
            rotCustomCenter.classList.toggle('hidden', this.value !== 'custom');
        });

        // ===== FUNGSI NAVIGASI TAB =====
        /**
         * Menampilkan tab yang dipilih dan menyembunyikan tab lainnya
         * @param {string} tabName - Nama tab yang akan ditampilkan
         */
        function showTab(tabName) {
            const tabs = document.querySelectorAll('.tab-content');
            const buttons = document.querySelectorAll('.tab-button');
            
            // Menyembunyikan semua tab dan menghapus status aktif
            tabs.forEach(tab => tab.classList.remove('active'));
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // Menampilkan tab yang dipilih dan menandainya sebagai aktif
            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
        }

        // ===== FUNGSI REFLEKSI =====
        /**
         * Menghitung hasil refleksi berdasarkan input pengguna
         */
        function calculateReflection() {
            // Mendapatkan nilai input dari pengguna
            const x = parseFloat(document.getElementById('pointX').value) || 0;
            const y = parseFloat(document.getElementById('pointY').value) || 0;
            const type = reflectionType.value;
            
            let resultX, resultY, formula;

            // Menghitung hasil berdasarkan jenis refleksi
            switch(type) {
                case 'x':
                    resultX = x;
                    resultY = -y;
                    formula = `A(x,y) → A'(x,-y) = A'(${x}, ${-y})`;
                    break;
                
                case 'y':
                    resultX = -x;
                    resultY = y;
                    formula = `A(x,y) → A'(-x,y) = A'(${-x}, ${y})`;
                    break;
                
                case 'origin':
                    resultX = -x;
                    resultY = -y;
                    formula = `A(x,y) → A'(-x,-y) = A'(${-x}, ${-y})`;
                    break;
                
                case 'y=x':
                    resultX = y;
                    resultY = x;
                    formula = `A(x,y) → A'(y,x) = A'(${y}, ${x})`;
                    break;
                
                case 'y=-x':
                    resultX = -y;
                    resultY = -x;
                    formula = `A(x,y) → A'(-y,-x) = A'(${-y}, ${-x})`;
                    break;
                
                case 'custom':
                    const a = parseFloat(document.getElementById('customA').value) || 0;
                    const b = parseFloat(document.getElementById('customB').value) || 0;
                    resultX = 2*a - x;
                    resultY = 2*b - y;
                    formula = `A(x,y) → A'(2a-x, 2b-y) = A'(${2*a}-${x}, ${2*b}-${y}) = A'(${resultX}, ${resultY})`;
                    break;
                
                case 'lineX':
                    const h = parseFloat(document.getElementById('lineH').value) || 0;
                    resultX = 2*h - x;
                    resultY = y;
                    formula = `A(x,y) → A'(2h-x, y) = A'(${2*h}-${x}, ${y}) = A'(${resultX}, ${resultY})`;
                    break;
                
                case 'lineY':
                    const k = parseFloat(document.getElementById('lineK').value) || 0;
                    resultX = x;
                    resultY = 2*k - y;
                    formula = `A(x,y) → A'(x, 2k-y) = A'(${x}, ${2*k}-${y}) = A'(${resultX}, ${resultY})`;
                    break;
            }

            // Menampilkan hasil perhitungan
            document.getElementById('originalPoint').textContent = `A(${x}, ${y})`;
            document.getElementById('reflectedPoint').textContent = `A'(${resultX}, ${resultY})`;
            document.getElementById('formula').textContent = formula;

            // Menggambar visualisasi
            drawCoordinateSystem(x, y, resultX, resultY, type);
        }

        /**
         * Menggambar sistem koordinat dan visualisasi refleksi
         * @param {number} originalX - Koordinat X titik awal
         * @param {number} originalY - Koordinat Y titik awal
         * @param {number} reflectedX - Koordinat X titik hasil
         * @param {number} reflectedY - Koordinat Y titik hasil
         * @param {string} type - Jenis refleksi
         */
        function drawCoordinateSystem(originalX, originalY, reflectedX, reflectedY, type) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const scale = 35;

            // Menggambar grid
            ctx.strokeStyle = '#f0f0f0';
            ctx.lineWidth = 1;
            
            for (let x = 0; x < canvas.width; x += scale) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
                ctx.stroke();
            }
            
            for (let y = 0; y < canvas.height; y += scale) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
                ctx.stroke();
            }

            // Menggambar sumbu koordinat
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            
            ctx.beginPath();
            ctx.moveTo(0, centerY);
            ctx.lineTo(canvas.width, centerY);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(centerX, 0);
            ctx.lineTo(centerX, canvas.height);
            ctx.stroke();

            // Menambahkan label sumbu
            ctx.fillStyle = '#333';
            ctx.font = 'bold 14px Arial';
            ctx.fillText('X', canvas.width - 20, centerY - 10);
            ctx.fillText('Y', centerX + 10, 20);
            ctx.fillText('O', centerX + 5, centerY + 15);

            // Menggambar garis refleksi
            ctx.strokeStyle = '#e74c3c';
            ctx.lineWidth = 3;
            ctx.setLineDash([8, 4]);

            switch(type) {
                case 'x':
                    ctx.strokeStyle = '#e74c3c';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(0, centerY);
                    ctx.lineTo(canvas.width, centerY);
                    ctx.stroke();
                    ctx.fillStyle = '#e74c3c';
                    ctx.font = 'bold 16px Arial';
                    ctx.fillText('Sumbu X', canvas.width - 80, centerY - 10);
                    break;
                    
                case 'y':
                    ctx.strokeStyle = '#e74c3c';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(centerX, 0);
                    ctx.lineTo(centerX, canvas.height);
                    ctx.stroke();
                    ctx.fillStyle = '#e74c3c';
                    ctx.font = 'bold 16px Arial';
                    ctx.fillText('Sumbu Y', centerX + 10, 30);
                    break;
                    
                case 'y=x':
                    ctx.beginPath();
                    ctx.moveTo(0, canvas.height);
                    ctx.lineTo(canvas.width, 0);
                    ctx.stroke();
                    ctx.fillStyle = '#e74c3c';
                    ctx.font = 'bold 16px Arial';
                    ctx.fillText('y = x', canvas.width - 60, 30);
                    break;
                    
                case 'y=-x':
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(canvas.width, canvas.height);
                    ctx.stroke();
                    ctx.fillStyle = '#e74c3c';
                    ctx.font = 'bold 16px Arial';
                    ctx.fillText('y = -x', canvas.width - 70, canvas.height - 10);
                    break;
                    
                case 'lineX':
                    const h = parseFloat(document.getElementById('lineH').value) || 0;
                    const lineX = centerX + h * scale;
                    ctx.beginPath();
                    ctx.moveTo(lineX, 0);
                    ctx.lineTo(lineX, canvas.height);
                    ctx.stroke();
                    ctx.fillStyle = '#e74c3c';
                    ctx.font = 'bold 16px Arial';
                    ctx.fillText(`x = ${h}`, lineX + 5, 30);
                    break;
                    
                case 'lineY':
                    const k = parseFloat(document.getElementById('lineK').value) || 0;
                    const lineY = centerY - k * scale;
                    ctx.beginPath();
                    ctx.moveTo(0, lineY);
                    ctx.lineTo(canvas.width, lineY);
                    ctx.stroke();
                    ctx.fillStyle = '#e74c3c';
                    ctx.font = 'bold 16px Arial';
                    ctx.fillText(`y = ${k}`, canvas.width - 60, lineY - 10);
                    break;
                    
                case 'custom':
                    const a = parseFloat(document.getElementById('customA').value) || 0;
                    const b = parseFloat(document.getElementById('customB').value) || 0;
                    const pointX = centerX + a * scale;
                    const pointY = centerY - b * scale;
                    
                    ctx.setLineDash([]);
                    ctx.fillStyle = '#9b59b6';
                    ctx.beginPath();
                    ctx.arc(pointX, pointY, 8, 0, 2 * Math.PI);
                    ctx.fill();
                    ctx.fillStyle = '#9b59b6';
                    ctx.font = 'bold 14px Arial';
                    ctx.fillText(`P(${a},${b})`, pointX + 12, pointY - 8);
                    break;
            }

            ctx.setLineDash([]);

            // Menghitung posisi titik di canvas
            const drawX = centerX + originalX * scale;
            const drawY = centerY - originalY * scale;
            const drawReflectedX = centerX + reflectedX * scale;
            const drawReflectedY = centerY - reflectedY * scale;

            // Menggambar garis penghubung
            ctx.strokeStyle = '#95a5a6';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 3]);
            ctx.beginPath();
            ctx.moveTo(drawX, drawY);
            ctx.lineTo(drawReflectedX, drawReflectedY);
            ctx.stroke();
            ctx.setLineDash([]);

            // Menggambar titik awal
            ctx.fillStyle = '#3498db';
            ctx.beginPath();
            ctx.arc(drawX, drawY, 10, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#2c3e50';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.fillStyle = '#2c3e50';
            ctx.font = 'bold 16px Arial';
            ctx.fillText(`A(${originalX},${originalY})`, drawX + 15, drawY - 10);

            // Menggambar titik hasil
            ctx.fillStyle = '#e74c3c';
            ctx.beginPath();
            ctx.arc(drawReflectedX, drawReflectedY, 10, 0, 2 * Math.PI);
            ctx.fill();
            ctx.strokeStyle = '#2c3e50';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            ctx.fillStyle = '#2c3e50';
            ctx.font = 'bold 16px Arial';
            ctx.fillText(`A'(${reflectedX},${reflectedY})`, drawReflectedX + 15, drawReflectedY - 10);
        }

        // ===== FUNGSI TRANSLASI =====
        /**
         * Menghitung hasil translasi berdasarkan input pengguna
         */
        function calculateTranslation() {
            const x = parseFloat(document.getElementById('transPointX').value) || 0;
            const y = parseFloat(document.getElementById('transPointY').value) || 0;
            const a = parseFloat(document.getElementById('transA').value) || 0;
            const b = parseFloat(document.getElementById('transB').value) || 0;
            
            const resultX = x + a;
            const resultY = y + b;
            
            // Menentukan arah pergeseran
            const horizontalDir = a > 0 ? 'kanan' : a < 0 ? 'kiri' : 'tidak bergeser horizontal';
            const verticalDir = b > 0 ? 'atas' : b < 0 ? 'bawah' : 'tidak bergeser vertikal';
            const horizontalDist = Math.abs(a);
            const verticalDist = Math.abs(b);
            
            let directionText = '📍 Pergeseran: ';
            if (a !== 0) directionText += `${horizontalDist} satuan ke ${horizontalDir}`;
            if (a !== 0 && b !== 0) directionText += ' dan ';
            if (b !== 0) directionText += `${verticalDist} satuan ke ${verticalDir}`;
            if (a === 0 && b === 0) directionText += 'Tidak ada pergeseran (titik tetap)';
            
            // Menampilkan hasil
            document.getElementById('transOriginalPoint').textContent = `A(${x}, ${y})`;
            document.getElementById('transVector').textContent = `T(${a}, ${b})`;
            document.getElementById('transResultPoint').textContent = `A'(${resultX}, ${resultY})`;
            document.getElementById('transFormula').textContent = 
                `A(${x}, ${y}) + T(${a}, ${b}) = A'(${x}+${a}, ${y}+${b}) = A'(${resultX}, ${resultY})`;
            document.getElementById('transDirection').textContent = directionText;
            
            // Menggambar visualisasi
            drawTranslation(x, y, resultX, resultY, a, b);
        }

        /**
         * Menggambar visualisasi translasi
         * @param {number} origX - Koordinat X titik awal
         * @param {number} origY - Koordinat Y titik awal
         * @param {number} resX - Koordinat X titik hasil
         * @param {number} resY - Koordinat Y titik hasil
         * @param {number} vecA - Komponen X vektor translasi
         * @param {number} vecB - Komponen Y vektor translasi
         */
        function drawTranslation(origX, origY, resX, resY, vecA, vecB) {
            transCtx.clearRect(0, 0, transCanvas.width, transCanvas.height);
            
            const centerX = transCanvas.width / 2;
            const centerY = transCanvas.height / 2;
            const scale = 35;

            // Menggambar grid
            transCtx.strokeStyle = '#f0f0f0';
            transCtx.lineWidth = 1;
            
            for (let x = 0; x < transCanvas.width; x += scale) {
                transCtx.beginPath();
                transCtx.moveTo(x, 0);
                transCtx.lineTo(x, transCanvas.height);
                transCtx.stroke();
            }
            
            for (let y = 0; y < transCanvas.height; y += scale) {
                transCtx.beginPath();
                transCtx.moveTo(0, y);
                transCtx.lineTo(transCanvas.width, y);
                transCtx.stroke();
            }

            // Menggambar sumbu koordinat
            transCtx.strokeStyle = '#333';
            transCtx.lineWidth = 2;
            
            transCtx.beginPath();
            transCtx.moveTo(0, centerY);
            transCtx.lineTo(transCanvas.width, centerY);
            transCtx.stroke();
            
            transCtx.beginPath();
            transCtx.moveTo(centerX, 0);
            transCtx.lineTo(centerX, transCanvas.height);
            transCtx.stroke();

            // Menambahkan label sumbu
            transCtx.fillStyle = '#333';
            transCtx.font = 'bold 14px Arial';
            transCtx.fillText('X', transCanvas.width - 20, centerY - 10);
            transCtx.fillText('Y', centerX + 10, 20);
            transCtx.fillText('O', centerX + 5, centerY + 15);

            // Menghitung posisi titik di canvas
            const drawOrigX = centerX + origX * scale;
            const drawOrigY = centerY - origY * scale;
            const drawResX = centerX + resX * scale;
            const drawResY = centerY - resY * scale;

            // Menggambar panah vektor translasi
            transCtx.strokeStyle = '#9b59b6';
            transCtx.lineWidth = 3;
            transCtx.fillStyle = '#9b59b6';
            
            // Menggambar garis panah
            transCtx.beginPath();
            transCtx.moveTo(drawOrigX, drawOrigY);
            transCtx.lineTo(drawResX, drawResY);
            transCtx.stroke();
            
            // Menggambar kepala panah
            const angle = Math.atan2(drawResY - drawOrigY, drawResX - drawOrigX);
            const arrowLength = 15;
            
            transCtx.beginPath();
            transCtx.moveTo(drawResX, drawResY);
            transCtx.lineTo(
                drawResX - arrowLength * Math.cos(angle - Math.PI / 6),
                drawResY - arrowLength * Math.sin(angle - Math.PI / 6)
            );
            transCtx.lineTo(
                drawResX - arrowLength * Math.cos(angle + Math.PI / 6),
                drawResY - arrowLength * Math.sin(angle + Math.PI / 6)
            );
            transCtx.closePath();
            transCtx.fill();
            
            // Menambahkan label vektor
            const midX = (drawOrigX + drawResX) / 2;
            const midY = (drawOrigY + drawResY) / 2;
            transCtx.fillStyle = '#9b59b6';
            transCtx.font = 'bold 16px Arial';
            transCtx.fillText(`T(${vecA},${vecB})`, midX + 10, midY - 10);

            // Menggambar titik awal
            transCtx.fillStyle = '#3498db';
            transCtx.beginPath();
            transCtx.arc(drawOrigX, drawOrigY, 10, 0, 2 * Math.PI);
            transCtx.fill();
            transCtx.strokeStyle = '#2c3e50';
            transCtx.lineWidth = 2;
            transCtx.stroke();
            
            transCtx.fillStyle = '#2c3e50';
            transCtx.font = 'bold 16px Arial';
            transCtx.fillText(`A(${origX},${origY})`, drawOrigX + 15, drawOrigY - 15);

            // Menggambar titik hasil
            transCtx.fillStyle = '#e74c3c';
            transCtx.beginPath();
            transCtx.arc(drawResX, drawResY, 10, 0, 2 * Math.PI);
            transCtx.fill();
            transCtx.strokeStyle = '#2c3e50';
            transCtx.lineWidth = 2;
            transCtx.stroke();
            
            transCtx.fillStyle = '#2c3e50';
            transCtx.font = 'bold 16px Arial';
            transCtx.fillText(`A'(${resX},${resY})`, drawResX + 15, drawResY + 25);
        }

        // ===== FUNGSI DILATASI =====
        /**
         * Menghitung hasil dilatasi berdasarkan input pengguna
         */
        function calculateDilation() {
            const x = parseFloat(document.getElementById('dilPointX').value) || 0;
            const y = parseFloat(document.getElementById('dilPointY').value) || 0;
            const centerType = dilationCenter.value;
            const k = parseFloat(document.getElementById('dilScale').value) || 1;
            
            let resultX, resultY, centerX, centerY, formula, centerText;
            
            // Menghitung berdasarkan jenis pusat dilatasi
            if (centerType === 'origin') {
                centerX = 0;
                centerY = 0;
                resultX = k * x;
                resultY = k * y;
                formula = `A(${x}, ${y}) → A'(${k}×${x}, ${k}×${y}) = A'(${resultX}, ${resultY})`;
                centerText = 'O(0, 0)';
            } else {
                centerX = parseFloat(document.getElementById('dilCenterA').value) || 0;
                centerY = parseFloat(document.getElementById('dilCenterB').value) || 0;
                resultX = k * (x - centerX) + centerX;
                resultY = k * (y - centerY) + centerY;
                formula = `A(${x}, ${y}) → A'(${k}(${x}-${centerX})+${centerX}, ${k}(${y}-${centerY})+${centerY}) = A'(${resultX}, ${resultY})`;
                centerText = `P(${centerX}, ${centerY})`;
            }
            
            // Menentukan efek dilatasi
            let effectText = '📍 Efek: ';
            if (k > 1) {
                effectText += `Perbesaran ${k}× dari ukuran semula`;
            } else if (k === 1) {
                effectText += 'Ukuran tetap (tidak berubah)';
            } else if (k > 0 && k < 1) {
                effectText += `Pengecilan menjadi ${k}× atau ${(k*100).toFixed(0)}% dari ukuran semula`;
            } else if (k < 0) {
                effectText += `Perbesaran ${Math.abs(k)}× dengan posisi terbalik`;
            } else {
                effectText += 'Titik menjadi pusat dilatasi';
            }
            
            // Menampilkan hasil
            document.getElementById('dilOriginalPoint').textContent = `A(${x}, ${y})`;
            document.getElementById('dilCenter').textContent = centerText;
            document.getElementById('dilScaleFactor').textContent = `k = ${k}`;
            document.getElementById('dilResultPoint').textContent = `A'(${resultX}, ${resultY})`;
            document.getElementById('dilFormula').textContent = formula;
            document.getElementById('dilEffect').textContent = effectText;
            
            // Menggambar visualisasi
            drawDilation(x, y, resultX, resultY, centerX, centerY, k);
        }

        /**
         * Menggambar visualisasi dilatasi
         * @param {number} origX - Koordinat X titik awal
         * @param {number} origY - Koordinat Y titik awal
         * @param {number} resX - Koordinat X titik hasil
         * @param {number} resY - Koordinat Y titik hasil
         * @param {number} centerX - Koordinat X pusat dilatasi
         * @param {number} centerY - Koordinat Y pusat dilatasi
         * @param {number} scale - Faktor skala dilatasi
         */
        function drawDilation(origX, origY, resX, resY, centerX, centerY, scale) {
            dilCtx.clearRect(0, 0, dilCanvas.width, dilCanvas.height);
            
            const canvasCenterX = dilCanvas.width / 2;
            const canvasCenterY = dilCanvas.height / 2;
            const gridScale = 30;

            // Menggambar grid
            dilCtx.strokeStyle = '#f0f0f0';
            dilCtx.lineWidth = 1;
            
            for (let x = 0; x < dilCanvas.width; x += gridScale) {
                dilCtx.beginPath();
                dilCtx.moveTo(x, 0);
                dilCtx.lineTo(x, dilCanvas.height);
                dilCtx.stroke();
            }
            
            for (let y = 0; y < dilCanvas.height; y += gridScale) {
                dilCtx.beginPath();
                dilCtx.moveTo(0, y);
                dilCtx.lineTo(dilCanvas.width, y);
                dilCtx.stroke();
            }

            // Menggambar sumbu koordinat
            dilCtx.strokeStyle = '#333';
            dilCtx.lineWidth = 2;
            
            dilCtx.beginPath();
            dilCtx.moveTo(0, canvasCenterY);
            dilCtx.lineTo(dilCanvas.width, canvasCenterY);
            dilCtx.stroke();
            
            dilCtx.beginPath();
            dilCtx.moveTo(canvasCenterX, 0);
            dilCtx.lineTo(canvasCenterX, dilCanvas.height);
            dilCtx.stroke();

            // Menambahkan label sumbu
            dilCtx.fillStyle = '#333';
            dilCtx.font = 'bold 14px Arial';
            dilCtx.fillText('X', dilCanvas.width - 20, canvasCenterY - 10);
            dilCtx.fillText('Y', canvasCenterX + 10, 20);

            // Menghitung posisi titik di canvas
            const drawOrigX = canvasCenterX + origX * gridScale;
            const drawOrigY = canvasCenterY - origY * gridScale;
            const drawResX = canvasCenterX + resX * gridScale;
            const drawResY = canvasCenterY - resY * gridScale;
            const drawCenterX = canvasCenterX + centerX * gridScale;
            const drawCenterY = canvasCenterY - centerY * gridScale;

            // Menggambar garis dari pusat ke titik
            dilCtx.strokeStyle = '#95a5a6';
            dilCtx.lineWidth = 2;
            dilCtx.setLineDash([5, 3]);
            
            // Garis ke titik awal
            dilCtx.beginPath();
            dilCtx.moveTo(drawCenterX, drawCenterY);
            dilCtx.lineTo(drawOrigX, drawOrigY);
            dilCtx.stroke();
            
            // Garis ke titik hasil
            dilCtx.strokeStyle = '#e74c3c';
            dilCtx.beginPath();
            dilCtx.moveTo(drawCenterX, drawCenterY);
            dilCtx.lineTo(drawResX, drawResY);
            dilCtx.stroke();
            
            dilCtx.setLineDash([]);

            // Menggambar pusat dilatasi
            dilCtx.fillStyle = '#9b59b6';
            dilCtx.beginPath();
            dilCtx.arc(drawCenterX, drawCenterY, 8, 0, 2 * Math.PI);
            dilCtx.fill();
            dilCtx.strokeStyle = '#2c3e50';
            dilCtx.lineWidth = 2;
            dilCtx.stroke();
            
            dilCtx.fillStyle = '#9b59b6';
            dilCtx.font = 'bold 16px Arial';
            const centerLabel = centerX === 0 && centerY === 0 ? 'O(0,0)' : `P(${centerX},${centerY})`;
            dilCtx.fillText(centerLabel, drawCenterX + 12, drawCenterY - 12);

            // Menggambar titik awal
            dilCtx.fillStyle = '#3498db';
            dilCtx.beginPath();
            dilCtx.arc(drawOrigX, drawOrigY, 10, 0, 2 * Math.PI);
            dilCtx.fill();
            dilCtx.strokeStyle = '#2c3e50';
            dilCtx.lineWidth = 2;
            dilCtx.stroke();
            
            dilCtx.fillStyle = '#2c3e50';
            dilCtx.font = 'bold 16px Arial';
            dilCtx.fillText(`A(${origX},${origY})`, drawOrigX + 15, drawOrigY - 15);

            // Menggambar titik hasil
            dilCtx.fillStyle = '#e74c3c';
            dilCtx.beginPath();
            dilCtx.arc(drawResX, drawResY, 10, 0, 2 * Math.PI);
            dilCtx.fill();
            dilCtx.strokeStyle = '#2c3e50';
            dilCtx.lineWidth = 2;
            dilCtx.stroke();
            
            dilCtx.fillStyle = '#2c3e50';
            dilCtx.font = 'bold 16px Arial';
            dilCtx.fillText(`A'(${resX},${resY})`, drawResX + 15, drawResY + 25);

            // Menambahkan label faktor skala
            const midX = (drawCenterX + drawResX) / 2;
            const midY = (drawCenterY + drawResY) / 2;
            dilCtx.fillStyle = '#e74c3c';
            dilCtx.font = 'bold 14px Arial';
            dilCtx.fillText(`k = ${scale}`, midX + 5, midY - 5);
        }

        // ===== FUNGSI ROTASI =====
        /**
         * Menghitung hasil rotasi berdasarkan input pengguna
         */
        function calculateRotation() {
            const x = parseFloat(document.getElementById('rotPointX').value) || 0;
            const y = parseFloat(document.getElementById('rotPointY').value) || 0;
            const centerType = rotationCenter.value;
            const angle = parseInt(document.getElementById('rotationAngle').value) || 90;
            
            let resultX, resultY, centerX, centerY, formula, centerText;
            
            // Menghitung berdasarkan jenis pusat rotasi
            if (centerType === 'origin') {
                centerX = 0;
                centerY = 0;
                centerText = 'O(0, 0)';
                
                // Rumus khusus untuk rotasi dengan pusat O(0,0)
                switch(angle) {
                    case 90:
                        resultX = -y;
                        resultY = x;
                        formula = `A(x,y) → A'(-y,x) = A'(${-y}, ${x})`;
                        break;
                    case 180:
                        resultX = -x;
                        resultY = -y;
                        formula = `A(x,y) → A'(-x,-y) = A'(${-x}, ${-y})`;
                        break;
                    case 270:
                        resultX = y;
                        resultY = -x;
                        formula = `A(x,y) → A'(y,-x) = A'(${y}, ${-x})`;
                        break;
                }
            } else {
                centerX = parseFloat(document.getElementById('rotCenterA').value) || 0;
                centerY = parseFloat(document.getElementById('rotCenterB').value) || 0;
                centerText = `P(${centerX}, ${centerY})`;
                
                // Konversi sudut ke radian
                const rad = angle * Math.PI / 180;
                const cos = Math.cos(rad);
                const sin = Math.sin(rad);
                
                // Rumus umum rotasi dengan pusat P(a,b)
                resultX = centerX + (x - centerX) * cos - (y - centerY) * sin;
                resultY = centerY + (x - centerX) * sin + (y - centerY) * cos;
                
                formula = `A(x,y) → A'(a+(x-a)cosθ-(y-b)sinθ, b+(x-a)sinθ+(y-b)cosθ) = A'(${resultX.toFixed(2)}, ${resultY.toFixed(2)})`;
            }
            
            // Menentukan arah rotasi
            let directionText = '📍 Arah rotasi: ';
            directionText += angle === 90 ? '90° berlawanan arah jarum jam' : 
                            angle === 180 ? '180° (setengah putaran)' : 
                            '270° (searah jarum jam)';
            
            // Menampilkan hasil
            document.getElementById('rotOriginalPoint').textContent = `A(${x}, ${y})`;
            document.getElementById('rotCenter').textContent = centerText;
            document.getElementById('rotAngle').textContent = `${angle}°`;
            document.getElementById('rotResultPoint').textContent = `A'(${resultX.toFixed(2)}, ${resultY.toFixed(2)})`;
            document.getElementById('rotFormula').textContent = formula;
            document.getElementById('rotDirection').textContent = directionText;
            
            // Menggambar visualisasi
            drawRotation(x, y, resultX, resultY, centerX, centerY, angle);
        }

        /**
         * Menggambar visualisasi rotasi
         * @param {number} origX - Koordinat X titik awal
         * @param {number} origY - Koordinat Y titik awal
         * @param {number} resX - Koordinat X titik hasil
         * @param {number} resY - Koordinat Y titik hasil
         * @param {number} centerX - Koordinat X pusat rotasi
         * @param {number} centerY - Koordinat Y pusat rotasi
         * @param {number} angle - Sudut rotasi dalam derajat
         */
        function drawRotation(origX, origY, resX, resY, centerX, centerY, angle) {
            rotCtx.clearRect(0, 0, rotCanvas.width, rotCanvas.height);
            
            const canvasCenterX = rotCanvas.width / 2;
            const canvasCenterY = rotCanvas.height / 2;
            const gridScale = 30;

            // Menggambar grid
            rotCtx.strokeStyle = '#f0f0f0';
            rotCtx.lineWidth = 1;
            
            for (let x = 0; x < rotCanvas.width; x += gridScale) {
                rotCtx.beginPath();
                rotCtx.moveTo(x, 0);
                rotCtx.lineTo(x, rotCanvas.height);
                rotCtx.stroke();
            }
            
            for (let y = 0; y < rotCanvas.height; y += gridScale) {
                rotCtx.beginPath();
                rotCtx.moveTo(0, y);
                rotCtx.lineTo(rotCanvas.width, y);
                rotCtx.stroke();
            }

            // Menggambar sumbu koordinat
            rotCtx.strokeStyle = '#333';
            rotCtx.lineWidth = 2;
            
            rotCtx.beginPath();
            rotCtx.moveTo(0, canvasCenterY);
            rotCtx.lineTo(rotCanvas.width, canvasCenterY);
            rotCtx.stroke();
            
            rotCtx.beginPath();
            rotCtx.moveTo(canvasCenterX, 0);
            rotCtx.lineTo(canvasCenterX, rotCanvas.height);
            rotCtx.stroke();

            // Menambahkan label sumbu
            rotCtx.fillStyle = '#333';
            rotCtx.font = 'bold 14px Arial';
            rotCtx.fillText('X', rotCanvas.width - 20, canvasCenterY - 10);
            rotCtx.fillText('Y', canvasCenterX + 10, 20);

            // Menghitung posisi titik di canvas
            const drawOrigX = canvasCenterX + origX * gridScale;
            const drawOrigY = canvasCenterY - origY * gridScale;
            const drawResX = canvasCenterX + resX * gridScale;
            const drawResY = canvasCenterY - resY * gridScale;
            const drawCenterX = canvasCenterX + centerX * gridScale;
            const drawCenterY = canvasCenterY - centerY * gridScale;

            // Menggambar busur rotasi
            const radius = Math.sqrt(Math.pow(drawOrigX - drawCenterX, 2) + Math.pow(drawOrigY - drawCenterY, 2));
            const startAngle = Math.atan2(drawOrigY - drawCenterY, drawOrigX - drawCenterX);
            const endAngle = startAngle + (angle * Math.PI / 180);
            
            rotCtx.strokeStyle = '#9b59b6';
            rotCtx.lineWidth = 2;
            rotCtx.beginPath();
            rotCtx.arc(drawCenterX, drawCenterY, radius, startAngle, endAngle, angle < 0);
            rotCtx.stroke();

            // Menggambar garis dari pusat ke titik
            rotCtx.strokeStyle = '#95a5a6';
            rotCtx.lineWidth = 2;
            rotCtx.setLineDash([5, 3]);
            
            // Garis ke titik awal
            rotCtx.beginPath();
            rotCtx.moveTo(drawCenterX, drawCenterY);
            rotCtx.lineTo(drawOrigX, drawOrigY);
            rotCtx.stroke();
            
            // Garis ke titik hasil
            rotCtx.beginPath();
            rotCtx.moveTo(drawCenterX, drawCenterY);
            rotCtx.lineTo(drawResX, drawResY);
            rotCtx.stroke();
            
            rotCtx.setLineDash([]);

            // Menggambar pusat rotasi
            rotCtx.fillStyle = '#9b59b6';
            rotCtx.beginPath();
            rotCtx.arc(drawCenterX, drawCenterY, 8, 0, 2 * Math.PI);
            rotCtx.fill();
            rotCtx.strokeStyle = '#2c3e50';
            rotCtx.lineWidth = 2;
            rotCtx.stroke();
            
            rotCtx.fillStyle = '#9b59b6';
            rotCtx.font = 'bold 16px Arial';
            const centerLabel = centerX === 0 && centerY === 0 ? 'O(0,0)' : `P(${centerX},${centerY})`;
            rotCtx.fillText(centerLabel, drawCenterX + 12, drawCenterY - 12);

            // Menggambar titik awal
            rotCtx.fillStyle = '#3498db';
            rotCtx.beginPath();
            rotCtx.arc(drawOrigX, drawOrigY, 10, 0, 2 * Math.PI);
            rotCtx.fill();
            rotCtx.strokeStyle = '#2c3e50';
            rotCtx.lineWidth = 2;
            rotCtx.stroke();
            
            rotCtx.fillStyle = '#2c3e50';
            rotCtx.font = 'bold 16px Arial';
            rotCtx.fillText(`A(${origX},${origY})`, drawOrigX + 15, drawOrigY - 15);

            // Menggambar titik hasil
            rotCtx.fillStyle = '#e74c3c';
            rotCtx.beginPath();
            rotCtx.arc(drawResX, drawResY, 10, 0, 2 * Math.PI);
            rotCtx.fill();
            rotCtx.strokeStyle = '#2c3e50';
            rotCtx.lineWidth = 2;
            rotCtx.stroke();
            
            rotCtx.fillStyle = '#2c3e50';
            rotCtx.font = 'bold 16px Arial';
            rotCtx.fillText(`A'(${resX.toFixed(2)},${resY.toFixed(2)})`, drawResX + 15, drawResY + 25);

            // Menambahkan label sudut rotasi
            const midAngle = (startAngle + endAngle) / 2;
            const labelX = drawCenterX + (radius * 0.7) * Math.cos(midAngle);
            const labelY = drawCenterY + (radius * 0.7) * Math.sin(midAngle);
            rotCtx.fillStyle = '#9b59b6';
            rotCtx.font = 'bold 14px Arial';
            rotCtx.fillText(`${angle}°`, labelX, labelY);
        }

        // ===== INISIALISASI AWAL =====
        // Menjalankan perhitungan awal untuk setiap simulator
        calculateReflection();
        calculateTranslation();
        calculateDilation();
        calculateRotation();

        // Menangani perubahan ukuran jendela
        window.addEventListener('resize', function() {
            calculateReflection();
            calculateTranslation();
            calculateDilation();
            calculateRotation();
        });