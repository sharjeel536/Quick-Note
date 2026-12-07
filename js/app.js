const cl = console.log;

const notetitle = document.getElementById('title');
const category = document.getElementById('category');
const time = document.getElementById('time-period');
const content = document.getElementById('content');
const pinned = document.getElementById('pinned');
const notecontainer = document.getElementById('notecontainer');
const heading = document.getElementById('create-heading');
const noteform = document.getElementById('note-form');
const SubmitBtn = document.getElementById('submitbtn');
const UpdateBtn = document.getElementById('updatebtn');
const search = document.getElementById('search');
const filterpill = [...document.getElementsByClassName('filter-chip')];
const idcount = document.getElementById('ideacount');
const wocount = document.getElementById('workcount');
const recicount = document.getElementById('recipecount');
const studcount = document.getElementById('studycount');


let categoryArr = ['study', 'recipe', 'idea', 'work'];

let NotesArr = [
    {
        note: "SQL Joins Quick Reference",
        category: "study",
        time: "10 min read",
        content: "INNER JOIN returns matching rows in both tables. LEFT JOIN keeps all rows from the left table and fills unmatched right columns with NULL.",
        pinned: true,
        noteid: "NT-201"
    },
    {
        note: "15-Minute Garlic Butter Pasta",
        category: "recipe",
        time: "15 mins",
        content: "Boil 200g spaghetti. Sauté 4 minced garlic cloves in 2 tbsp butter, toss pasta with chili flakes, parmesan, and a splash of pasta water.",
        pinned: true,
        noteid: "NT-202"
    },
    {
        note: "REST API CRUD Checklist",
        category: "work",
        time: "5 mins",
        content: "POST /items (201 Created), GET /items (200 OK), PUT /items/:id (200 OK), DELETE /items/:id (204 No Content). Always validate payload inputs.",
        pinned: false,
        noteid: "NT-203"
    },
    {
        note: "Weekend Portfolio App Idea",
        category: "idea",
        time: "2 hrs sprint",
        content: "Build a clean single-page CRUD starter kit with export-to-JSON and status filter pills.",
        pinned: false,
        noteid: "NT-204"
    }
];

function count() {
    let ideacount = 0;
    let workcount = 0;
    let recipecount = 0;
    let studycount = 0;
    for (let i = 0; i < NotesArr.length; i++) {
        if (NotesArr[i].category.toLowerCase() == 'study') {
            studycount++;
        } else if (NotesArr[i].category.toLowerCase() == 'work') {
            workcount++;
        } else if (NotesArr[i].category.toLowerCase() == 'recipe') {
            recipecount++;
        } else if (NotesArr[i].category.toLowerCase() == 'idea') {
            ideacount++;
        }
        studcount.innerText = studycount;
        wocount.innerText = workcount;
        recicount.innerText = recipecount;
        idcount.innerText = ideacount;
    }
    return 0;
}

function ispinned(pin) {
    if (pin) {
        return "is-pinned";
    } else {
        return 0;
    }
}

function pintext(pin) {
    if (pin) {
        return "Pinned";
    } else {
        return "Pin";
    }
}


function pill(pin) {
    if (pin) {
        return "pin-pill";
    } else {
        return "pin-placeholder";
    }
}


function notetemplate(arr) {
    let result = " ";
    arr.forEach(ele => {
        result += `<article class="note-card note-card-study ${ispinned(ele.pinned)} ${ele.category} all" id="${ele.noteid}">
                    <div class="note-meta">
                        <span class="category-pill">${ele.category}</span>
                        <span class="time-pill">${ele.time}</span>
                        <span class="${pill(ele.pinned)}">${pintext(ele.pinned)}</span>
                    </div>
                    <h3>${ele.note}</h3>
                    <p>${ele.content}</p>
                    <footer class="note-footer">
                        <div class="note-actions">
                            <button class="text-button" type="button" onclick="onEdit(this)">Edit</button>
                            <button class="text-button delete-button" type="button" onclick="onRemove(this)">Delete</button>
                        </div>
                    </footer>
                </article>`
    });
    notecontainer.innerHTML = result;
    count();

}
notetemplate(NotesArr);



function onSubmit(eve) {
    eve.preventDefault();
    let NewObj = {
        note: notetitle.value,
        category: category.value,
        time: time.value,
        content: content.value,
        pinned: pinned.checked,
        noteid: crypto.randomUUID()
    }
    noteform.reset();
    NotesArr.push(NewObj);

    let newtag = document.createElement('article');
    newtag.classList.add('note-card', 'note-card-study', `${ispinned(NewObj.pinned)}`, `${NewObj.category}`, 'all');
    newtag.id = NewObj.noteid;
    newtag.innerHTML = `<div class="note-meta">
                        <span class="category-pill">${NewObj.category}</span>
                        <span class="time-pill">${NewObj.time}</span>
                        <span class="${pill(NewObj.pinned)}">${pintext(NewObj.pinned)}</span>
                    </div>
                    <h3>${NewObj.note}</h3>
                    <p>${NewObj.content}</p>
                    <footer class="note-footer">
                        <div class="note-actions">
                            <button class="text-button" type="button" onclick="onEdit(this)">Edit</button>
                            <button class="text-button delete-button" type="button" onclick="onRemove(this)">Delete</button>
                        </div>
                    </footer>`;
    NewObj.pinned ? notecontainer.prepend(newtag) : notecontainer.append(newtag);
    count();
}

function onEdit(ele) {
    let edit_id = ele.closest('article').id;
    let edit_Obj = NotesArr.find(obj => obj.noteid == edit_id);
    heading.innerText = 'Update a Note';
    notetitle.value = edit_Obj.note;
    category.value = edit_Obj.category.toLowerCase();
    time.value = edit_Obj.time;
    content.value = edit_Obj.content;
    pinned.checked = edit_Obj.pinned ? true : false;
    UpdateBtn.classList.remove('d-none');
    SubmitBtn.classList.add('d-none');
    noteform.setAttribute('data-editid', edit_id);
}


function onUpdate() {
    let update_id = noteform.getAttribute('data-editid');
    noteform.removeAttribute('data-editid');
    let Updated_Obj = {
        note: notetitle.value,
        category: category.value,
        time: time.value,
        content: content.value,
        pinned: pinned.checked,
        noteid: update_id
    };
    let index = NotesArr.findIndex(obj => obj.noteid == update_id);
    NotesArr[index] = Updated_Obj;
    noteform.reset();
    heading.innerText = 'Create a Note';
    UpdateBtn.classList.add('d-none');
    SubmitBtn.classList.remove('d-none');
    let card = document.getElementById(update_id);
    categoryArr.find(cat => card.classList.replace(cat, Updated_Obj.category));
    if (Updated_Obj.pinned == true) {
        card.classList.add('is-pinned');
    } else {
        card.classList.remove('is-pinned');
    }
    card.classList.add('all');

    card.innerHTML = `<div class="note-meta">
                        <span class="category-pill">${Updated_Obj.category}</span>
                        <span class="time-pill">${Updated_Obj.time}</span>
                        <span class="${pill(Updated_Obj.pinned)}">${pintext(Updated_Obj.pinned)}</span>
                    </div>
                    <h3>${Updated_Obj.note}</h3>
                    <p>${Updated_Obj.content}</p>
                    <footer class="note-footer">
                        <div class="note-actions">
                            <button class="text-button" type="button" onclick="onEdit(this)">Edit</button>
                            <button class="text-button delete-button" type="button" onclick="onRemove(this)">Delete</button>
                        </div>
                    </footer>`
    count();
}

function onRemove(ele) {
    let Remove_id = ele.closest('article').id;

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#e6ad35",
        cancelButtonColor: "#75664e",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            let index = NotesArr.findIndex(obj => Remove_id == obj.noteid);
            NotesArr.splice(index, 1);
            ele.closest('article').remove();
            count();
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });
}

function onFilter(ele) {
    cl(filterpill);
    let value = ele.target.value;
    let allcard = [...document.querySelectorAll('.all')];
    if (value) {
        allcard.forEach(cards => cards.classList.add('d-none'));
        let filteredarray = [...document.getElementsByClassName(value)];
        filteredarray.forEach(cards => cards.classList.remove('d-none'));
        filterpill.forEach(cards => cards.classList.remove('is-active'));
        filterpill.find(pill => {
            if (pill.innerText.toLowerCase() == value) {
                pill.classList.add('is-active');
            }
        });
    } else {
        allcard.forEach(cards => cards.classList.remove('d-none'));
        filterpill.forEach(cards => cards.classList.remove('is-active'));
        let allpill = filterpill.find(cards => cards.innerText == 'All');
        allpill.classList.add('is-active');
    }
}



noteform.addEventListener('submit', onSubmit);
UpdateBtn.addEventListener('click', onUpdate)
search.addEventListener('change', onFilter)