document.getElementById("ncForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const data = {
        date: document.getElementById("date_nc").value,
        responsable: document.getElementById("responsable_declaration").value,
        fonction: document.getElementById("fonction").value,
        zone: document.getElementById("zone").value,
        type: document.getElementById("type_nc").value,
        gravite: document.getElementById("gravite").value,
        description: document.getElementById("description").value,
        action_corrective: document.getElementById("action_corrective").value,
        responsable_action: document.getElementById("responsable_action").value,
        action_preventive: document.getElementById("action_preventive").value,
        decision: document.getElementById("decision").value,
        photo: "Non gérée pour le moment"
    };

    fetch("https://script.google.com/macros/s/AKfycbxtkrALLuBM-0jWdzrcNfMCrtxsByf46kNYtqvCrCppba3KREIdkRQzcrRtMJ0M3Lmrsg/exec", {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(() => {
        alert("✅ Non-conformité enregistrée avec succès");
        document.getElementById("ncForm").reset();
    })
    .catch(error => {
        alert("❌ Erreur lors de l’enregistrement");
        console.error(error);
    });
});



