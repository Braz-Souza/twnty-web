class Timer2020 {
    constructor() {
        this.timerElement = document.getElementById('timer');
        this.statusElement = document.getElementById('status-text');
        this.breakButton = document.getElementById('break-button');
        this.notificationSound = document.getElementById('notification-sound');
        this.progressBar = document.getElementById('pbar');
        
        this.workTime = 20 * 60; // 20 minutos em segundos
        this.breakTime = 20; // 20 segundos
        this.percentage = 100 / this.workTime; // Percentual para a barra de progresso
        this.currentTime = this.workTime;
        this.isBreakTime = false;
        this.intervalId = null;
        
        this.init();
    }
    
    init() {
        this.updateDisplay();
        this.breakButton.addEventListener('click', () => this.startBreak());
        this.startWorkTimer();
    }
    
    startWorkTimer() {
        this.isBreakTime = false;
        this.currentTime = this.workTime;
        this.statusElement.textContent = 'Trabalhando... Foque na tela';
        this.breakButton.style.display = 'none';
        this.timerElement.className = 'timer-work';
        
        this.intervalId = setInterval(() => {
            this.currentTime--;
            this.updateDisplay();
            
            if (this.currentTime <= 0) {
                this.workTimerFinished();
            }
        }, 1000);
    }
    
    workTimerFinished() {
        clearInterval(this.intervalId);
        this.playNotification();
        this.statusElement.textContent = '⏰ Hora da pausa! Olhe para algo a 20 metros de distância';
        this.breakButton.style.display = 'inline-block';
        this.timerElement.className = 'timer-finished';
        
        // Piscar a tela para chamar atenção
        document.body.style.animation = 'pulse 1s infinite';
    }
    
    startBreak() {
        document.body.style.animation = '';
        this.isBreakTime = true;
        this.currentTime = this.breakTime;
        this.statusElement.textContent = '👀 Olhando para longe... Relaxe os olhos';
        this.breakButton.style.display = 'none';
        this.timerElement.className = 'timer-break';
        
        this.intervalId = setInterval(() => {
            this.currentTime--;
            this.updateDisplay();
            
            if (this.currentTime <= 0) {
                this.breakFinished();
            }
        }, 1000);
    }
    
    breakFinished() {
        clearInterval(this.intervalId);
        this.playNotification();
        this.statusElement.textContent = '✅ Pausa concluída! Voltando ao trabalho...';
        
        setTimeout(() => {
            this.startWorkTimer();
        }, 2000);
    }
    
    updateDisplay() {
        const minutes = Math.floor(this.currentTime / 60);
        const seconds = this.currentTime % 60;
        this.timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        const percentage = this.currentTime/this.workTime * 100;
        this.progressBar.value = percentage;
    }
    
    playNotification() {
        // Criar um beep usando Web Audio API como fallback
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            console.log('Não foi possível reproduzir o som de notificação');
        }
        
        // Tentar usar o elemento audio como backup
        try {
            this.notificationSound.play();
        } catch (error) {
            console.log('Não foi possível reproduzir o som de notificação via elemento audio');
        }
    }
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new Timer2020();
});
