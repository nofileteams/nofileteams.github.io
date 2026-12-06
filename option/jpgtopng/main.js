const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");
const select = document.createElement("input");
select.type = "file";
const text1 = document.getElementById("text1");
const text2 = document.getElementById("text2");
const downloads = document.createElement("a");
const downloadbtn = document.getElementById("downloader");
const selectbtn = document.getElementById("selectbtn");

console.log("test message");

select.value = "";
select.accept = ".jpg,image";
//downloads.disabled = true;
let isdownload = false;

downloadbtn.addEventListener("click", () => {
	if (isdownload === true) {
		downloads.click();
	};
});

selectbtn.addEventListener("click", () => {
	select.click();
});

select.addEventListener("change", (event) => {
	const files = event.target.files[0];
	downloads.href = "";
	downloads.download = "";
	text1.textContent = "none";
	isdownload = false;
	if (!files || files.length === 0) return;
	const filenames1 = files.name;
	const filenames2 = filenames1.lastIndexOf(".");
	const filenames3 = filenames1.substring(0, parseInt(filenames2));
	const filenames4 = filenames3 + String(".png");
	const filenames5 = filenames1.substring(parseInt(filenames2), filenames1.length);
	text2.textContent = files.name;
	if (filenames5 !== ".jpg") {
		text2.textContent = files.name + " (Invalid file)";
	};
	if (filenames5 !== ".jpg") return;
	
	
	const sprite_url = URL.createObjectURL(files);
	text1.textContent = filenames4;
	const sprite = new Image;
	sprite.src = sprite_url;
	
	
	sprite.onload = function() {
		console.log("loaded!");
		isdownload = true;
		const widths = sprite.naturalWidth;
		const heights = sprite.naturalHeight;
		canvas.width = widths; canvas.height = heights;
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.save();
		ctx.drawImage(sprite, 0, 0, widths, heights);
		ctx.restore();
		urls2 = canvas.toDataURL("image/png");
		downloads.href = urls2;
		downloads.download = filenames4;
		select.value = "";
	};
});
