async function userData() {
    const get = await fetch('https://jsonplaceholder.typicode.com/users');
    let data = await get.json();
    
    let allCards = '';

    data.forEach((user) =>{
        let card = `
        <div class="col-md-4  mb-4">
            <div class="card">
                <div class="card-body">
                    <h4 class="card-title">${user.name}</h4>
                    <p class="card-text">Email: ${user.email}</p>
                    <p class="card-text">Phone: ${user.phone}</p>
                    <p class="card-text">Company: ${user.company.name}</p>
                    <p class="card-text">address: ${user.address.city}</p>
                    <p class="card-text">website: ${user.website}</p>
                </div>
            </div>
        </div>`
        allCards += card;
    });
    document.getElementById('user-container').innerHTML = allCards;

}
userData();


async function postData() {
    const getPost = await fetch('https://jsonplaceholder.typicode.com/posts');
    let pData = await getPost.json();
    let allPosts = '';

    pData.forEach((post) =>{
        let postCard = `
        <div class="col-md-4 mb-4">
            <div class="card">
                <div class="card-body post-card">
                     <h3 class="card-title"><span style="font-weight: bold; color: #093c5d"; ">Product ID:</span> ${post.id}</h3>   
                    <h4 class="card-title"><span style="font-weight: bold; color: #093c5d"; ">Title:</span> ${post.title}</h4>                   
                </div>
            </div>
        </div>`
        allPosts += postCard ;
    });
    document.getElementById('post-container').innerHTML = allPosts;
}
postData();



