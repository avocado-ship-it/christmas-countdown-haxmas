const date = new Date();  
const days = date.getDate();  
const month = date.getMonth() + 1;  
const year = date.getFullYear();  
  
//list of all the images in img/ornaments and a list of emojis the top decoration thing can be  
const ornamentImg = ["1.png", "2.png"];  
const stars = ["⭐", "💫", "💖", "🎄", "🏴‍☠️", "👾"];  
  
function changeStar(){  
    let randomIndex = Math.floor(Math.random() * 6 );  
    document.getElementById("star").innerText = stars[randomIndex];  
}  
  
//checks if the HTML elements have loaded before doing anything  
document.addEventListener('DOMContentLoaded', () => {  
    //sets the elements with the IDs to variables for easy access!  
    const decorations = document.getElementById("decorations");  
    const dateText = document.getElementById("date");  
    const star = document.getElementById("star");  
  
    //sets the text inside dateText to DD/MM/YY (the superior format)  
    dateText.innerText = days + "/" + month + "/" + year;  
  
    //checks if the month is december  
    if(month === 12){  
        let daysTilChristmas = Math.max(25-days,0);  
  
        //for each day til christmas; it adds another ornament to the christmas tree  
        // Define grid positions that stay within the triangular tree shape
        const treePositions = [
            {col: 3, row: 2}, // top center (below star)
            {col: 2, row: 3}, {col: 4, row: 3}, // row 3 - narrow part
            {col: 2, row: 4}, {col: 3, row: 4}, {col: 4, row: 4}, // row 4 - middle
            {col: 2, row: 5}, {col: 4, row: 5}, // row 5 - wider
            {col: 2, row: 6}, {col: 3, row: 6}, {col: 4, row: 6} // row 6 - bottom
        ];
        
        // Shuffle the positions for more randomness
        const shuffledPositions = [...treePositions].sort(() => Math.random() - 0.5);
        
        for(let i = 0; i < Math.min(daysTilChristmas, shuffledPositions.length); i++){  
            const randomImg = ornamentImg[Math.floor(Math.random()*ornamentImg.length)];
            const position = shuffledPositions[i];
            const ornament = document.createElement('img');
            ornament.src = `img/ornaments/${randomImg}`;
            ornament.className = 'ornament';
            ornament.style.gridColumn = position.col;
            ornament.style.gridRow = position.row;
            decorations.appendChild(ornament);
        }  
    }  
  
    star.addEventListener('click', changeStar);  
})