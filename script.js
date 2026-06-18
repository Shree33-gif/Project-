function checkPrivacy() {

    let profile = parseInt(document.getElementById("profile").value);
    let posts = parseInt(document.getElementById("posts").value);
    let friends = parseInt(document.getElementById("friends").value);
    let location = parseInt(document.getElementById("location").value);
    let search = parseInt(document.getElementById("search").value);

    let score = profile + posts + friends + location + search;
    let maxScore = 50;

    let percentage = (score / maxScore) * 100;

    let resultText = "";
    let suggestions = [];

    if (percentage >= 80) {
        resultText = "🟢 Excellent Privacy Protection";
        suggestions.push("Your account is well protected.");
    } 
    else if (percentage >= 50) {
        resultText = "🟡 Moderate Privacy";
        suggestions.push("Improve your location sharing settings.");
        suggestions.push("Restrict profile visibility further.");
    } 
    else {
        resultText = "🔴 High Privacy Risk!";
        suggestions.push("Set profile to private immediately.");
        suggestions.push("Disable location sharing.");
        suggestions.push("Limit friend requests from unknown users.");
    }

    document.getElementById("resultText").innerHTML =
        `<h3>${resultText}</h3><p>Score: ${score}/50</p>`;

    document.getElementById("progress").style.width = percentage + "%";

    document.getElementById("suggestions").innerHTML =
        "<ul>" + suggestions.map(s => `<li>${s}</li>`).join("") + "</ul>";
}