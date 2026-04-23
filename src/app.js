/*
* File: app.js
* Author: Nagy Áron
* Copyright: 2026, Nagy Áron
* Group: Szoft I/N
* Date: 2026-04-23
* Github: https://github.com/lopnifox/
* Licenc: MIT
*/

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'
import Swal from 'sweetalert2'

const propertyList = [
	{ id: 1, type: "sale", price: 65000, city: "Pécs", baseArea: 80 },
	{ id: 2, type: "sale", price: 102000, city: "Pécs", baseArea: 75 },
	{ id: 3, type: "sale", price: 89000, city: "Pécs", baseArea: 120 },
	{ id: 4, type: "sale", price: 48000, city: "Szeged", baseArea: 67 },
	{ id: 5, type: "sale", price: 57000, city: "Hatvan", baseArea: 98 },
	{ id: 6, type: "rent", price: 90, city: "Pécs", baseArea: 72 }
]

const doc = {
    tbody: document.querySelector("#tbody"),
    aboutButton: document.querySelector("#aboutButton")
}

var rows = ""
propertyList.forEach(prop => {
    var row = `
        <tr>
            <td>${prop.id}</td>
            <td>${prop.type}</td>
            <td>${prop.price}</td>
            <td>${prop.city}</td>
            <td>${prop.baseArea}</td>
        </tr>
    `

    rows += row
})
doc.tbody.innerHTML += rows

doc.aboutButton.addEventListener("click", () => {
    const modalContent = `
        <div class="modal fade" id="aboutModal" tabindex="-1" aria-labelledby="aboutModalLabel" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="aboutModalLabel">Névjegy</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <p><strong>Név:</strong> Nagy Áron</p>
                        <p><strong>GitHub:</strong> <a href="https://github.com/lopnifox">https://github.com/lopnifox</a></p>
                    </div>
                </div>
            </div>
        </div>
    `

    doc.tbody.innerHTML += modalContent
    const aboutModal = new bootstrap.Modal(document.getElementById("aboutModal"))
    aboutModal.show()
})