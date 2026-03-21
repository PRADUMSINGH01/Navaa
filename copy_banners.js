const fs = require('fs');
const path = require('path');

const srcDir = "C:\\Users\\CHANDANK\\.gemini\\antigravity\\brain\\05f60932-82f7-44aa-b576-0a705adf2f4e";
const destDir = path.join(__dirname, "public", "images", "banners");

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

const filesToCopy = [
    { src: "navaa_banner_kurti_1774000110309.png", dest: "banner_kurti.png" },
    { src: "navaa_banner_college_1774000162797.png", dest: "banner_college.png" },
    { src: "navaa_banner_bottoms_1774000207174.png", dest: "banner_bottoms.png" },
    { src: "navaa_banner_shirt_1774000256393.png", dest: "banner_shirt.png" }
];

let allSuccess = true;
filesToCopy.forEach(file => {
    const srcPath = path.join(srcDir, file.src);
    const destPath = path.join(destDir, file.dest);
    try {
        if (fs.existsSync(srcPath)) {
            fs.copyFileSync(srcPath, destPath);
            console.log("Copied", file.dest);
        } else {
            console.log("Source not found:", srcPath);
            allSuccess = false;
        }
    } catch (e) {
        console.error("Error copying", file.dest, e);
        allSuccess = false;
    }
});

if (allSuccess) {
    console.log("\nSuccess: All banners are now correctly stored in public/images/banners");
} else {
    console.log("\nFailed to copy all banners.");
}
