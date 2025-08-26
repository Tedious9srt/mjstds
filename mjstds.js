class miniJsTds extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode: "open"});
  }

  connectedCallback() {
    const src = this.getAttribute("src");
    if (src) {
      if (!src.endsWith(".mjstds")) {
        console.error("Error: File must have a .mjstds extension");
        return;
      }
      fetch(src)
        .then(res => res.text())
        .then(code => {
          const transpiled = this.transpile(code);
          eval(transpiled);
        });
    } else {
      let code = this.textContent.trim();
      let transpiled = this.transpile(code);
      eval(transpiled);
    }
  }

  transpile(code) {
    const map = {
      "lg": "console.log",
      "err": "console.error",
      "wrn": "console.warn",
      "tm": "console.time",
      "te": "console.timeEnd",
      "cls": "class",
      "cns": "constructor",
      "lt": "let",
      "cnst": "const",
      "vr": "let",
      "gebid": "getElementById",
      "gebcn": "getElementsByClassName",
      "qs": "querySelector",
      "qsa": "querySelectorAll",
      "apd": "appendChild",
      "rm": "removeChild",
      "ct": "createElement",
      "atb": "addEventListener",
      "rmv": "removeEventListener",
      "inn": "innerHTML",
      "txt": "textContent",
      "val": "value",
      "stl": "style",
      "cl": "classList",
      "tme": "setTimeout",
      "intv": "setInterval",
      "clr": "clearInterval",
      "ret": "return",
      "fn": "function",
      "afn": "() =>",
      "if": "if",
      "el": "else",
      "elif": "else if",
      "for": "for",
      "wh": "while",
      "brk": "break",
      "cont": "continue",
      "sw": "switch",
      "cs": "case",
      "df": "default",
      "tr": "try",
      "cth": "catch",
      "thr": "throw",
      "imp": "import",
      "exp": "export",
      "nm": "name",
      "prm": "prompt",
      "al": "alert",
      "cnf": "confirm",
      "loc": "location",
      "doc": "document",
      "wnd": "window",
      "arr": "Array",
      "obj": "Object",
      "str": "String",
      "num": "Number",
      "bool": "Boolean",
      "set": "Set",
      "map": "Map",
      "rng": "Math.random",
      "floor": "Math.floor",
      "ceil": "Math.ceil",
      "round": "Math.round",
      "pow": "Math.pow",
      "sqrt": "Math.sqrt",
      "len": "length",
      "push": "push",
      "pop": "pop",
      "shift": "shift",
      "unshift": "unshift",
      "inc": "includes",
      "ind": "indexOf",
      "slc": "slice",
      "spl": "split",
      "rep": "replace",
      "up": "toUpperCase",
      "low": "toLowerCase",
      "jn": "join",
      "keys": "Object.keys",
      "vals": "Object.values",
      "ent": "Object.entries",
      "jsonp": "JSON.parse",
      "jsons": "JSON.stringify",
      "filt": "filter",
      "mapfn": "map",
      "red": "reduce",
      "som": "some",
      "evr": "every",
      "find": "find",
      "findidx": "findIndex"
    };
    for (let key in map) {
      const regex = new RegExp("\\b" + key + "\\b", "g");
      code = code.replace(regex, map[key]);
    }
    return code;
  }
}

customElements.define("mini-js-tds", miniJsTds);