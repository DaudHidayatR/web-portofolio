(() => {
	window.dataLayer = window.dataLayer || [];
	function gtag() {
		// biome-ignore lint/complexity/noArguments: Google Analytics gtag.js requires pushing the Arguments object.
		window.dataLayer.push(arguments);
	}

	const loadAnalytics = () => {
		if (document.querySelector('script[data-analytics="gtag"]')) return;

		const script = document.createElement("script");
		script.async = true;
		script.src = "https://www.googletagmanager.com/gtag/js?id=G-67YE3ZCP1V";
		script.dataset.analytics = "gtag";
		script.onload = () => {
			gtag("js", new Date());
			gtag("config", "G-67YE3ZCP1V");
		};
		document.head.appendChild(script);
	};

	if ("requestIdleCallback" in window) {
		requestIdleCallback(loadAnalytics, { timeout: 2500 });
	} else {
		window.addEventListener("load", () => setTimeout(loadAnalytics, 1500), {
			once: true,
		});
	}
})();
