(() => {
	const storedTheme = localStorage.getItem("theme");
	const theme =
		storedTheme === "editorial-light" || storedTheme === "editorial-dark"
			? storedTheme
			: matchMedia("(prefers-color-scheme: dark)").matches
				? "editorial-dark"
				: "editorial-light";
	document.documentElement.setAttribute("data-theme", theme);
})();
