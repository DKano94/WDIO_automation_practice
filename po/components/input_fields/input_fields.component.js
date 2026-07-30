class InputFieldsComponent {

    get inputMovieName() {
        return $('input[data-testid="input-movie-name"]');
    }
    get inputAppendText(){
        return $('input[data-testid="input-append-text"]');
    }
    get submitButton(){
        return $('button=Submit');
    }
    get resultText(){
        return $('[data-testid="result-s01"]');
    }
}

export default new InputFieldsComponent();