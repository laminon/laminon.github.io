{
const s=document.createElement("style");
s.textContent=`
    #types{
            background: rgba(233, 233, 233, 0.253);
            padding: 10px;
            border-radius:25px;
    }
    .c{
        user-select:none;
        text-shadow:2px 2px 2px rgba(0,0,0,0.5);
        text-align:center;
        align-content:center;
        text-decoration:none;
        font-family:"Nunito",sans-serif,system-ui;
        color:white;
        font-size:2vw;
        border-radius:0.5em;
        transition:transform 0.5s ease;
        padding:20px;
        padding-top:10px;
        padding-bottom:10px;
        border:2px solid rgba(0,0,0,0.5);
    }
    .column{
        display:flex;
        flex-direction:column;
        z-index:999;
        gap:10px;
        margin:5px;
        top:130px;
        left:20px;
        position:fixed;
        overflow-y:scroll;
    }
`;

document.head.appendChild(s);

document.body.insertAdjacentHTML("afterbegin",`
    <div class="column" id='types'>
        <a class="c" href="/learn/bitmap/index.html">Bitmap</a>
        <a class="c" href="/learn/vector/index.html">Vector</a>
        <a class="c" href="/learn/script/index.html">Scripting</a>
    </div>
`);
}