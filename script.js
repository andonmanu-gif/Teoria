class MusicQuiz {
    constructor() {
        this.currentQuestion = 0;
        this.correctAnswers = 0;
        this.questionBank = this.createQuestionBank();
        this.currentQuestionData = null;
        
        this.initializeElements();
        this.bindEvents();
        this.loadNewQuestion();
    }
    
    initializeElements() {
        this.questionText = document.getElementById('question-text');
        this.optionsContainer = document.getElementById('options-container');
        this.feedback = document.getElementById('feedback');
        this.feedbackText = document.getElementById('feedback-text');
        this.nextButton = document.getElementById('next-button');
        this.currentQuestionSpan = document.getElementById('current-question');
        this.correctCountSpan = document.getElementById('correct-count');
        this.finishButton = document.getElementById('finish-button');
    }
    
    bindEvents() {
        this.nextButton.addEventListener('click', () => this.loadNewQuestion());
        this.finishButton.addEventListener('click', () => this.showFinalScore());
    }
    
    createQuestionBank() {
        return [
            // Intervalos
            {
                question: "¿Cuántos semitonos tiene una quinta justa?",
                options: ["6 semitonos", "7 semitonos", "8 semitonos", "5 semitonos"],
                correct: 1
            },
            {
                question: "¿Qué intervalo hay entre Do y Mi?",
                options: ["Segunda mayor", "Tercera menor", "Tercera mayor", "Cuarta justa"],
                correct: 2
            },
            {
                question: "¿Cuántos semitonos tiene una octava?",
                options: ["10 semitonos", "11 semitonos", "12 semitonos", "13 semitonos"],
                correct: 2
            },
            
            // Escalas
            {
                question: "¿Cuál es la estructura de semitonos y tonos de la escala mayor?",
                options: ["T-T-S-T-T-T-S", "T-S-T-T-S-T-T", "S-T-T-S-T-T-T", "T-T-T-S-T-T-S"],
                correct: 0
            },
            {
                question: "¿Qué notas tiene la escala de Do mayor?",
                options: ["Do-Re-Mi-Fa-Sol-La-Si", "Do-Re-Mi♭-Fa-Sol-La-Si♭", "Do-Re♭-Mi-Fa-Sol-La♭-Si", "Do-Re-Mi-Fa♯-Sol-La-Si"],
                correct: 0
            },
            {
                question: "¿Cuántas alteraciones tiene la tonalidad de Sol mayor?",
                options: ["Ninguna", "1 sostenido", "2 sostenidos", "1 bemol"],
                correct: 1
            },
            
            // Acordes
            {
                question: "¿Qué notas forman el acorde de Do mayor?",
                options: ["Do-Mi-Sol", "Do-Mi♭-Sol", "Do-Re-Mi", "Do-Fa-Sol"],
                correct: 0
            },
            {
                question: "¿Cómo se forma un acorde menor?",
                options: ["1ª-3ª mayor-5ª justa", "1ª-3ª menor-5ª justa", "1ª-3ª mayor-5ª aumentada", "1ª-2ª mayor-5ª justa"],
                correct: 1
            },
            {
                question: "¿Qué acorde se forma con las notas Fa-La-Do?",
                options: ["Fa mayor", "La menor", "Do mayor", "Fa menor"],
                correct: 0
            },
            
            // Compases y ritmo
            {
                question: "¿Cuántos tiempos tiene un compás de 4/4?",
                options: ["3 tiempos", "4 tiempos", "2 tiempos", "6 tiempos"],
                correct: 1
            },
            {
                question: "¿Qué figura musical equivale a 2 tiempos en un compás de 4/4?",
                options: ["Negra", "Blanca", "Corchea", "Redonda"],
                correct: 1
            },
            {
                question: "¿Cuántas corcheas caben en una negra?",
                options: ["1", "2", "3", "4"],
                correct: 1
            },
            
            // Claves
            {
                question: "¿En qué línea se coloca la clave de Sol?",
                options: ["Primera línea", "Segunda línea", "Tercera línea", "Cuarta línea"],
                correct: 1
            },
            {
                question: "¿Qué nota se encuentra en la segunda línea en clave de Sol?",
                options: ["Mi", "Sol", "Si", "Re"],
                correct: 1
            },
            {
                question: "¿En qué línea se coloca la clave de Fa?",
                options: ["Segunda línea", "Tercera línea", "Cuarta línea", "Primera línea"],
                correct: 2
            },
            
            // Círculo de quintas
            {
                question: "¿Cuál es la tonalidad relativa menor de Do mayor?",
                options: ["La menor", "Re menor", "Mi menor", "Sol menor"],
                correct: 0
            },
            {
                question: "¿Cuántos sostenidos tiene la tonalidad de Re mayor?",
                options: ["1 sostenido", "2 sostenidos", "3 sostenidos", "4 sostenidos"],
                correct: 1
            },
            {
                question: "¿Cuál es la tonalidad que tiene 3 bemoles?",
                options: ["Fa mayor", "Si♭ mayor", "Mi♭ mayor", "La♭ mayor"],
                correct: 2
            }
        ];
    }
    
    generateRandomQuestion() {
        // Generar preguntas adicionales dinámicamente
        const dynamicQuestions = [
            this.generateIntervalQuestion(),
            this.generateScaleQuestion(),
            this.generateChordQuestion(),
            this.generateRhythmQuestion()
        ];
        
        // Combinar preguntas fijas con dinámicas
        const allQuestions = [...this.questionBank, ...dynamicQuestions];
        return allQuestions[Math.floor(Math.random() * allQuestions.length)];
    }
    
    generateIntervalQuestion() {
        const notes = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
        const intervals = [
            { name: 'Segunda mayor', semitones: 2 },
            { name: 'Tercera mayor', semitones: 4 },
            { name: 'Cuarta justa', semitones: 5 },
            { name: 'Quinta justa', semitones: 7 },
            { name: 'Sexta mayor', semitones: 9 }
        ];
        
        const note1 = notes[Math.floor(Math.random() * notes.length)];
        const interval = intervals[Math.floor(Math.random() * intervals.length)];
        
        const wrongOptions = intervals.filter(i => i.name !== interval.name)
            .slice(0, 3).map(i => i.name);
        
        const options = [interval.name, ...wrongOptions].sort(() => Math.random() - 0.5);
        const correctIndex = options.indexOf(interval.name);
        
        return {
            question: `Si partimos de ${note1}, ¿qué intervalo necesitamos para llegar ${interval.semitones} semitonos más arriba?`,
            options: options,
            correct: correctIndex
        };
    }
    
    generateScaleQuestion() {
        const majorScales = [
            { key: 'Do mayor', sharps: 0, flats: 0 },
            { key: 'Sol mayor', sharps: 1, flats: 0 },
            { key: 'Re mayor', sharps: 2, flats: 0 },
            { key: 'Fa mayor', sharps: 0, flats: 1 },
            { key: 'Si♭ mayor', sharps: 0, flats: 2 }
        ];
        
        const scale = majorScales[Math.floor(Math.random() * majorScales.length)];
        let correctAnswer;
        
        if (scale.sharps > 0) {
            correctAnswer = `${scale.sharps} sostenido${scale.sharps > 1 ? 's' : ''}`;
        } else if (scale.flats > 0) {
            correctAnswer = `${scale.flats} bemol${scale.flats > 1 ? 'es' : ''}`;
        } else {
            correctAnswer = 'Ninguna alteración';
        }
        
        const wrongOptions = ['1 sostenido', '2 sostenidos', '1 bemol', '2 bemoles', 'Ninguna alteración']
            .filter(opt => opt !== correctAnswer).slice(0, 3);
        
        const options = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);
        const correctIndex = options.indexOf(correctAnswer);
        
        return {
            question: `¿Cuántas alteraciones tiene la tonalidad de ${scale.key}?`,
            options: options,
            correct: correctIndex
        };
    }
    
    generateChordQuestion() {
        const chords = [
            { name: 'Do mayor', notes: 'Do-Mi-Sol' },
            { name: 'Re menor', notes: 'Re-Fa-La' },
            { name: 'Mi menor', notes: 'Mi-Sol-Si' },
            { name: 'Fa mayor', notes: 'Fa-La-Do' },
            { name: 'Sol mayor', notes: 'Sol-Si-Re' },
            { name: 'La menor', notes: 'La-Do-Mi' }
        ];
        
        const chord = chords[Math.floor(Math.random() * chords.length)];
        const wrongOptions = chords.filter(c => c.notes !== chord.notes)
            .slice(0, 3).map(c => c.notes);
        
        const options = [chord.notes, ...wrongOptions].sort(() => Math.random() - 0.5);
        const correctIndex = options.indexOf(chord.notes);
        
        return {
            question: `¿Qué notas forman el acorde de ${chord.name}?`,
            options: options,
            correct: correctIndex
        };
    }
    
    generateRhythmQuestion() {
        const rhythmQuestions = [
            {
                question: "¿Cuántas semicorcheas caben en una negra?",
                options: ["2", "4", "6", "8"],
                correct: 1
            },
            {
                question: "¿Qué figura musical dura medio tiempo en un compás de 4/4?",
                options: ["Negra", "Corchea", "Blanca", "Semicorchea"],
                correct: 1
            },
            {
                question: "¿Cuántos tiempos dura una blanca con puntillo?",
                options: ["2 tiempos", "3 tiempos", "4 tiempos", "1.5 tiempos"],
                correct: 1
            }
        ];
        
        return rhythmQuestions[Math.floor(Math.random() * rhythmQuestions.length)];
    }
    
    loadNewQuestion() {
        this.currentQuestion++;
        this.currentQuestionData = this.generateRandomQuestion();
        
        this.questionText.textContent = this.currentQuestionData.question;
        this.optionsContainer.innerHTML = '';
        this.feedback.style.display = 'none';
        
        this.currentQuestionData.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.addEventListener('click', () => this.selectAnswer(index));
            this.optionsContainer.appendChild(button);
        });
        
        this.updateScore();
    }
    
    selectAnswer(selectedIndex) {
        const buttons = this.optionsContainer.querySelectorAll('.option-btn');
        const isCorrect = selectedIndex === this.currentQuestionData.correct;
        
        buttons.forEach((button, index) => {
            button.classList.add('disabled');
            if (index === this.currentQuestionData.correct) {
                button.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                button.classList.add('incorrect');
            }
        });
        
        if (isCorrect) {
            this.correctAnswers++;
            this.feedbackText.textContent = '¡Correcto! 🎉';
            this.feedback.className = 'feedback correct';
        } else {
            this.feedbackText.textContent = `Incorrecto. La respuesta correcta era: ${this.currentQuestionData.options[this.currentQuestionData.correct]}`;
            this.feedback.className = 'feedback incorrect';
        }
        
        this.feedback.style.display = 'block';
        this.updateScore();
    }
    
    updateScore() {
        this.currentQuestionSpan.textContent = this.currentQuestion;
        this.correctCountSpan.textContent = this.correctAnswers;
    }
    
    showFinalScore() {
        const percentage = Math.round((this.correctAnswers / this.currentQuestion) * 100);
        let message = `¡Quiz terminado!\n\nResultados:\n`;
        message += `Preguntas respondidas: ${this.currentQuestion}\n`;
        message += `Respuestas correctas: ${this.correctAnswers}\n`;
        message += `Porcentaje de acierto: ${percentage}%\n\n`;
        
        if (percentage >= 90) {
            message += "¡Excelente! Eres un maestro de la teoría musical 🎼";
        } else if (percentage >= 70) {
            message += "¡Muy bien! Tienes buenos conocimientos musicales 🎵";
        } else if (percentage >= 50) {
            message += "No está mal, pero puedes mejorar 🎶";
        } else {
            message += "Necesitas estudiar más teoría musical 📚";
        }
        
        alert(message);
        
        if (confirm("¿Quieres empezar un nuevo quiz?")) {
            this.resetQuiz();
        }
    }
    
    resetQuiz() {
        this.currentQuestion = 0;
        this.correctAnswers = 0;
        this.loadNewQuestion();
    }
}

// Inicializar el quiz cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new MusicQuiz();
});