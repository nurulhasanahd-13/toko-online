let keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

function tambahKeranjang(id, nama, harga) {
  const index = keranjang.findIndex((item) => item.id === id);

  if (index !== -1) {
    keranjang[index].qty++;
  } else {
    keranjang.push({ id, nama, harga, qty: 1 });
  }

  simpanKeranjang();
}

function simpanKeranjang() {
  localStorage.setItem("keranjang", JSON.stringify(keranjang));
  renderKeranjang();
}

function renderKeranjang() {
  const list = document.getElementById("listKeranjang");
  const total = document.getElementById("totalHarga");

  list.innerHTML = "";
  let sum = 0;

  keranjang.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nama} (${item.qty}) - Rp ${item.harga * item.qty}
      <button onclick="hapusItem(${item.id})">❌</button>
    `;
    list.appendChild(li);
    sum += item.harga * item.qty;
  });

  total.textContent = "Total: Rp " + sum;
}

function hapusItem(id) {
  keranjang = keranjang.filter((item) => item.id !== id);
  simpanKeranjang();
}

function kosongkan() {
  keranjang = [];
  localStorage.removeItem("keranjang");
  renderKeranjang();
}

function checkout() {
  if (!keranjang.length) {
    alert("Keranjang masih kosong");
    return;
  }

  const nama = document.getElementById("nama").value;
  const alamat = document.getElementById("alamat").value;

  if (!nama || !alamat) {
    alert("Lengkapi data checkout");
    return;
  }

  let pesan = `Halo SCADA STORE%0A%0ANama: ${nama}%0AAlamat: ${alamat}%0A%0APesanan:%0A`;
  let total = 0;

  keranjang.forEach((item) => {
    pesan += `- ${item.nama} x${item.qty} = Rp ${item.harga * item.qty}%0A`;
    total += item.harga * item.qty;
  });

  pesan += `%0ATotal: Rp ${total}`;

  window.open(`https://wa.me/6281234567890?text=${pesan}`, "_blank");
}

renderKeranjang();
