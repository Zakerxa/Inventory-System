const DarkMode = {
    setMode(mode) {
        localStorage.setItem("ZAKERXA-Theme", mode);
    },
    getMode() {
        return localStorage.getItem("ZAKERXA-Theme") || "light";
    },
};

export default DarkMode;