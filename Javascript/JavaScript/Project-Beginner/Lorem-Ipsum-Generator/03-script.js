const tagOption = ["p", "h1", "h2", "h3"];

const tag_select = document.getElementById("tag-select");
const include_html_element = document.getElementById("include-html");
const render_element = document.getElementById("render-html");
const paragraph_element = document.getElementById("range-paragraph");
const count_praragraph_element = document.getElementById("count-para");
const word_element = document.getElementById("range-word");
const count_word_element = document.getElementById("count-word");

function createOption(){
    
    tagOption.map(tag => {
        const option = document.createElement("option");
        option.value = tag;
        option.textContent = `<${tag}>`;
        tag_select.appendChild(option);
    });
    // range slider paragraph
    paragraph_element.addEventListener("input", ()=>{
        count_praragraph_element.textContent = paragraph_element.value;
    });
    // range slider word
    word_element.addEventListener("input", ()=>{
        count_word_element.textContent = word_element.value;
    });

    const button_element = document.getElementById("button");
    button_element.addEventListener("click", displayGetValue);
};

function createWords(num){

    const rawLorem = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Et vel iure, dolor expedita dolore provident culpa quo odio repellendus quis cumque! Necessitatibus culpa quos ab eaque quam! Accusamus, laudantium cumque?";
    // conver paragraph lorem into word each.
    const wordArray = rawLorem.split(/\s+/);

    const return_word = [];
    for(let i = 0; i < num; i++){
        const word_random = Math.floor(Math.random() * wordArray.length);
        return_word.push(wordArray[word_random]);
    };
    return return_word.join(" ");
};

function createParagraph(tag, paragraph, word, includeHtml){
    const return_paragraph = [];

    for(let i = 0; i < paragraph; i++){
        const words = createWords(word);
        if(includeHtml === "yes"){
            return_paragraph.push(`<${tag}>${words}</${tag}>`);
        }
        else{
            return_paragraph.push(words);
        }
    }
    return includeHtml === "yes" ? return_paragraph.join("") : return_paragraph.join("\n\n");
};

function displayGetValue(e){
    e.preventDefault();
    const paragraph = parseInt(paragraph_element.value);
    const word = parseInt(word_element.value);
    const tag = tag_select.value;
    const includeHtml = include_html_element.value;

    render_element.textContent = createParagraph(tag, paragraph, word, includeHtml);
};
createOption();