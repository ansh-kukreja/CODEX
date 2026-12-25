## To Setup EJS

```
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
```

- Create "views" Folder

```
e.g.
res.render("posts/index.ejs", {allPosts});
```




<br>
<br>

## To make "req" object readable
```
app.use(express.urlencoded({extended: true}));
```




<br>
<br>

## To use Method-Override
```
npm i method-override

const methodOverride = require("method-override");

app.use(methodOverride("_method"));


e.g.

<form method="POST" action="/posts/abcd?_method=PUT">
```




<br>
<br>

## To use Ejs-Mate
```
npm i ejs-mate

const ejsMate = require("ejs-mate")

app.engine('ejs', ejsMate);
```

- Create a folder 'views/layouts'

e.g.

Creating a file 'views/layouts/boilerplate.ejs'
```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Throne Thoughts</title>
</head>
<body>
    <h1>Share your weird thoughts</h1>

    <div class="container"><%- body %></div>        // Will Import the 'body' tag inside it //
</body>
</html>
```

Using it as the Container for other files, like index.ejs

```
<% layout("/layouts/boilerplate.ejs") %>        // Will Wrap the below 'body' and put it inside 'boilerplate.ejs' //

<body>
    <h1>All Posts</h1>

    <form method="GET" action="/posts/new">
        <button>Post Your Thought</button>
    </form>

    <ul>
        <% for (let post of allPosts) { %>
            <li>
                <a href="/posts/<%= post._id %>"> 
                    <%= post.content %> 
                </a>
            </li>

            <br>
        <% } %>
    </ul>

</body>
```





<br>
<br>
 
## To serve static files

Create a folder 'public'

```
app.use(express.static(path.join(__dirname, "/public")));
```

To use a static file e.g.
```
<link rel="stylesheet" href="/css/style.css">
```

