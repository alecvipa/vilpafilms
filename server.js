require('dotenv').config();

// Dependencies
var express = require("express");
var exphbs = require("express-handlebars");
const nodemailer = require("nodemailer");
const email = process.env.email;
const superSecretPwd = process.env.superSecretPwd;
const tokenFb = process.env.tokenAccesoFB
const path = require('path');

// 1. IMPORTA TU ARCHIVO JSON AQUÍ
const catalogData = require('./catalog.json');

// Create an instance of the express app.
var app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(express.static("public"));

// Set the port of our application
// process.env.PORT lets the port be set by Heroku
var PORT = process.env.PORT || 3000;

// Set Handlebars as the default templating engine.
app.engine("handlebars", exphbs.engine({ defaultLayout: "main" }));
app.set("view engine", "handlebars");

// Redirect to https://xyncs.com
const targetBaseUrl = 'https://www.vilpafilms.com/home';





// Routes
app.get('/', function (req, res) {
    res.redirect(targetBaseUrl);
    // res.render('home');

});
// app.get('/inicio', function (req, res) {
//     // res.redirect(targetBaseUrl);
//     res.render('inicio');

// });
app.get('/home', function (req, res) {
    var params = req.params.params;
    res.render('home');
});
app.get('/max/redsea', function (req, res) {
    var params = req.params.params;
    res.render('redsea');
});
app.get('/inflight', function (req, res) {
    var params = req.params.params;
    res.render('inflight');
});
app.get('/inflight/comedy', function (req, res) {
    var params = req.params.params;
    res.render('comedy');
});
app.get('/inflight/animation', function (req, res) {
    var params = req.params.params;
    res.render('animation');
});
app.get('/inflight/cannes', function (req, res) {
    var params = req.params.params;
    res.render('cannes');
});
app.get('/inflight/drama', function (req, res) {
    var params = req.params.params;
    res.render('drama');
});
app.get('/max/redsuitcase', function (req, res) {
    var params = req.params.params;
    res.render('redsuitcase');
});
app.get('/max/thetalent', function (req, res) {
    var params = req.params.params;
    res.render('thetalent');
});
app.get('/max/starling', function (req, res) {
    var params = req.params.params;
    res.render('starling');
});
app.get('/postproduction-fund', function (req, res) {
    var params = req.params.params;
    res.render('postproduction-fund');
});

app.get('/submissions', function (req, res) {
    var params = req.params.params;
    res.render('submissions');
});
app.get('/short-submissions', function (req, res) {
    var params = req.params.params;
    res.render('short-submissions');
});
app.get('/feature-submissions', function (req, res) {
    var params = req.params.params;
    res.render('feature-submissions');
});

app.get('/contact', function (req, res) {
    var params = req.params.params;
    res.render('contact');
});

app.get('/privacy', function (req, res) {
    var params = req.params.params;
    res.render('privacy');
});
app.get('/vilpamax', function (req, res) {
    var params = req.params.params;
    res.render('vilpamax');
});

app.get('/koverage', function (req, res) {
    var params = req.params.params;
    res.render('koverage');
});

app.get('/broadkst-checkout-liveaction', function (req, res) {
    var params = req.params.params;
    res.render('broadkst-checkout-liveaction');
});
app.get('/broadkst-checkout-animation', function (req, res) {
    var params = req.params.params;
    res.render('broadkst-checkout-animation');
});
app.get('/broadkst-checkout-documentary', function (req, res) {
    var params = req.params.params;
    res.render('broadkst-checkout-documentary');
});

app.get('/broadkst-checkout-experimental', function (req, res) {
    var params = req.params.params;
    res.render('broadkst-checkout-experimental');
});
app.get('/koverage-checkout-basic', function (req, res) {
    var params = req.params.params;
    res.render('koverage-checkout-basic');
});
app.get('/koverage-checkout-premium', function (req, res) {
    var params = req.params.params;
    res.render('koverage-checkout-premium');
});
app.get('/koverage-checkout-books', function (req, res) {
    var params = req.params.params;
    res.render('koverage-checkout-books');
});
app.get('/koverage-checkout-women', function (req, res) {
    var params = req.params.params;
    res.render('koverage-checkout-women');
});
app.get('/terms-koverage', function (req, res) {
    var params = req.params.params;
    res.render('terms-koverage');
});
app.get('/terms-creatives', function (req, res) {
    var params = req.params.params;
    res.render('terms-creatives');
});
app.get('/vilpa-talents', function (req, res) {
    var params = req.params.params;
    res.render('vilpa-talents');
});
app.get('/masterclass', function (req, res) {
    var params = req.params.params;
    res.render('masterclass');
});
app.get('/talents/alejandrovilpa', function (req, res) {
    var params = req.params.params;
    res.render('alejandrovilpa');
});
app.get('/talents/dimitrifontaine', function (req, res) {
    var params = req.params.params;
    res.render('dimitrifontaine');
});
app.get('/talents/carlaaguilarlopez', function (req, res) {
    var params = req.params.params;
    res.render('carlaaguilarlopez');
});
app.get('/news', function (req, res) {
    var params = req.params.params;
    res.render('news');
});
app.get('/articles/vilpa-oracle-launch', function (req, res) {
    var params = req.params.params;
    res.render('vilpa-oracle-launch');
});
app.get('/articles/skin-premiered-vilpamax', function (req, res) {
    var params = req.params.params;
    res.render('skin-premiered-vilpamax');
});
app.get('/articles/rock-paper-scissors', function (req, res) {
    var params = req.params.params;
    res.render('rock-paper-scissors');
});
app.get('/articles/inside-blue-shades', function (req, res) {
    var params = req.params.params;
    res.render('inside-blue-shades');
});
app.get('/articles/script-screen-winner-finalists', function (req, res) {
    var params = req.params.params;
    res.render('script-screen-winner-finalists');
});
app.get('/articles/entre-les-mots', function (req, res) {
    var params = req.params.params;
    res.render('entre-les-mots');
});
app.get('/articles/it-aint-where-youre-from', function (req, res) {
    var params = req.params.params;
    res.render('it-aint-where-youre-from');
});
app.get('/ads', function (req, res) {
    var params = req.params.params;
    res.render('ads');
});
app.get('/terms', function (req, res) {
    var params = req.params.params;
    res.render('terms');
});
app.get('/vilpa-games', function (req, res) {
    var params = req.params.params;
    res.render('vilpa-games');
});
app.get('/games-edge-of-space', function (req, res) {
    var params = req.params.params;
    res.render('games-edge-of-space');
});
app.get('/articles/dimitri-interview-blueshades', function (req, res) {
    var params = req.params.params;
    res.render('dimitri-interview-blueshades');
});
app.get('/articles/carla-interview-blueshades', function (req, res) {
    var params = req.params.params;
    res.render('carla-interview-blueshades');
});
app.get('/vilpa-max-trailers', function (req, res) {
    var params = req.params.params;
    res.render('vilpa-max-trailers');
});
app.get('/catalogue', function (req, res) {
    var params = req.params.params;
    res.render('catalogue');
});
app.get('/sitemap.xml', function (req, res) {
    res.header('Content-Type', 'application/xml');
    res.sendFile(path.join(__dirname, 'sitemap.xml'));
});


// 2. NUEVA RUTA PARA TU API DE PELÍCULAS
app.get('/api/catalog', function (req, res) {
    res.json(catalogData);
});

// Nodemailer route

app.post("/ajax/email", function (request, response) {
    console.log(email);
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        secure: false,
        port: 25,
        auth: {
            user: email,
            pass: superSecretPwd
        },
        tls: {
            rejectUnauthorized: false
        }
    });


    var htmlBody = `<h2>Correo de contacto</h2><p>Nombre: ${request.body.name} </p><p> Correo electrónico: <a href='mailto: ${request.body.email}'>${request.body.email}</a></p><p>Mensaje:${request.body.message} </p>`;
    var mail = {
        from: '"Team: Xyncs Web Studio',
        to: 'hebrit_626@hotmail.com',
        subject: '¡Te ha llegado un correo en Vilpa Films!',
        html: htmlBody
    };
    transporter.sendMail(mail, function (err, info) {
        if (err) {
            return console.log(err);
        } else {
            console.log("message sent!");
        };
    });
});



// Start our server so that it can begin listening to client requests.
app.listen(PORT, function () {
    // Log (server-side) when our server has started
    console.log("Server listening on: http://localhost:" + PORT);
});