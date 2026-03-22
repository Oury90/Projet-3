import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({ extended : true}));
app.set('view engine', 'ejs');

//get all post
app.get('/', (req, res) =>{
  
    res.render('index.ejs', {datas: posts})
})

app.get('/post', (req, res) =>{
    res.render('form.ejs', {editPost : ''})
})

//filter the post


app.post('/filter', (req, res) =>{
    const auteur = req.body.auteur;
    const filterPost = posts.filter(post => post.auteur.toLowerCase().includes(auteur.toLowerCase()));
    res.render('index.ejs', {datas: filterPost})
})

//Create a new post
app.post('/post', (req, res) =>{
    const newPost = {
        id: posts.length + 1,
        titre: req.body.titre,
        contenu: req.body.contenu,
        auteur: req.body.auteur
    }
    posts.push(newPost)
    res.redirect('/')
})

//Edit a post
app.get('/edit/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const editPost = posts.find(post => post.id === id);

    res.render('form.ejs', {editPost : editPost})
})


app.post('/edit/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const editPost =  posts.find(post => post.id === id);

    editPost.titre = req.body.titre;
    editPost.contenu = req.body.contenu;
    editPost.auteur = req.body.auteur;
    res.redirect('/')

})

//Delete Post

app.get('/delete/:id', (req, res) =>{
    const id = parseInt(req.params.id);
    const indexPost = posts.findIndex(post => post.id === id);

    if (indexPost > -1) {
        posts.splice(indexPost, 1)
        res.redirect('/')
    }else{
        res.send('Error : Post not deleted')
    }
})

app.listen(port, (req, res) =>{
    console.log(`This server is running on port ${port}`)
})







const posts = [
  {
    id: 1,
    titre: "Introduction à la logistique",
    contenu: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    auteur: "Amadou Diallo"
  },
  {
    id: 2,
    titre: "Gestion des stocks",
    contenu: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    auteur: "Fatou Camara"
  },
  {
    id: 3,
    titre: "Transport international",
    contenu: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    auteur: "Mamadou Bah"
  },
  {
    id: 4,
    titre: "Chaîne d’approvisionnement",
    contenu: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    auteur: "Aissatou Diallo"
  },
  {
    id: 5,
    titre: "Optimisation des coûts",
    contenu: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.",
    auteur: "Ibrahima Keita"
  }
]