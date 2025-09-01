var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
function createUser(name) {
    return { name: name, createdAt: new Date(), talk: function () {
            console.log("Eu sou", name);
        },
    };
}
function updateWallet(user, wallet) {
    user.wallet = __assign(__assign({}, user.wallet), wallet);
}
var lucas = createUser("Lucas");
lucas.talk();
updateWallet(lucas, { coins: 20 });
