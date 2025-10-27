function apiRequest(){
    document.querySelector("#grid").textContent = "";
    const url = 'https://api.unsplash.com/search/photos?query='+input.value+'&per_page=30&client_id=SouHY7Uul-OxoMl3LL3c0NkxUtjIrKwf3tsGk1JaiVo';
    fetch(url)
    .then(response=>{
        if(!response.ok) throw Error(response.statusText);
        return response.json();
    })

    .then(data=>{
        data.results.forEach(element => {
            console.log(element.urls.full);
            let image = document.createElement("img");
            image.src = element.urls.full;
            image.className = "grid-item";
            document.querySelector("#grid").appendChild(image);
        });
        for(let i=0; i<data.results.lenght; i++){
            console.log(data.results[i]);
            let image = document.createElement('img');
            image.className = 'img';
            image.src = data.results[i].urls.full;
            document.body.appendChild(image);
        }
        console.table(data);
    })
    .catch(error =>alert(error));
}
