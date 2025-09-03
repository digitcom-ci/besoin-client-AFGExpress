document.getElementById("besoinForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let client = document.getElementById("client").value;
  let contact = document.getElementById("contact").value;
  let phone = document.getElementById("phone").value;
  let email = document.getElementById("email").value || "Non fourni";
  let objet = document.getElementById("objet").value;
  let urgence = document.getElementById("urgence").value;
  let pieces = document.getElementById("pieces").value;
  let paiement = document.getElementById("paiement").value;
  let commentaires = document.getElementById("commentaires").value || "Aucun";

  let message =
    `📑 FICHE DE BESOINS CLIENT – AFG EXPRESS\n\n` +
    `👤 Client / Structure : ${client}\n` +
    `📞 Contact : ${contact}\n` +
    `☎️ Téléphone : ${phone}\n` +
    `📧 Email : ${email}\n\n` +
    `📌 Objet : ${objet}\n` +
    `⏱ Urgence : ${urgence}\n` +
    `📎 Pièces : ${pieces}\n` +
    `💰 Paiement : ${paiement}\n\n` +
    `💬 Commentaires : ${commentaires}`;

  // Numéro WhatsApp de réception (remplacer par ton numéro sans +)
  let phoneNumber = "2250797484729";

  let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});
