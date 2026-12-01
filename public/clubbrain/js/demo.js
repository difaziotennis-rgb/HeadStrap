
const data = window.CLUB_BRAIN_SAMPLE;
const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const titles = {
  push_clinic: "Undersold clinic",
  junior_fill: "Junior fill",
  nudge_lapsed: "Lapsed win-back",
  lesson_pack: "Lesson pack",
  extra_session: "Extra session",
  offpeak_fill: "Off-peak fill",
  post_lesson: "After a lesson"
};
let offers = data.offers.map((row) => Object.assign({state: "pending"}, row));
let queuedPlan = [];
let tour = [];
let tourIndex = 0;

function show(id) {
  document.getElementById("desk").classList.toggle("hidden", id !== "desk");
  document.getElementById("growth").classList.toggle("hidden", id !== "growth");
  document.getElementById("chooser").classList.toggle("hidden", id === "desk" || id === "growth");
}

function render() {
  document.getElementById("club-name").textContent = data.club;
  document.getElementById("place").textContent = data.place + " · seed " + data.seed;
  document.getElementById("claims").textContent = data.claims_passed + " sample claims passed";
  document.getElementById("summary").textContent = data.summary;
  document.getElementById("did").textContent = data.did;
  document.getElementById("lift-amount").textContent = data.lift.amount;
  document.getElementById("lift-range").textContent = data.lift.low
    ? "95% range " + data.lift.low + " to " + data.lift.high + ". Treated minus holdout. Band: " + data.lift.band + "."
    : "95% range was not estimated for this month.";
  document.getElementById("lift-linked").textContent = "Linked revenue " + data.lift.linked + ". Payments by members named on an approved play. Not lift.";
  document.getElementById("lift-sentence").textContent = data.lift.sentence;
  document.getElementById("kpis").innerHTML = data.kpis.map((item) =>
    "<article class='kpi'><span>" + item.label + "</span><strong>" + item.value + "</strong></article>").join("");
  let heat = "<div></div>";
  for (let hour = 7; hour < 22; hour += 1) heat += "<div>" + hour + "</div>";
  days.forEach((name, dow) => {
    heat += "<div>" + name + "</div>";
    for (let hour = 7; hour < 22; hour += 1) {
      const value = data.heatmap[dow + ":" + hour] || 0;
      const tone = Math.max(0, 232 - value * 2);
      heat += "<div style='background:rgb(" + tone + "," + (214 - value) + "," + (184 - value) + ")'>" + (value || "") + "</div>";
    }
  });
  document.getElementById("heatmap").innerHTML = heat;
  document.getElementById("coaches").innerHTML = data.coaches.map((coach) =>
    "<p><span class='role'>programming</span>" + coach.name + " · " + coach.hours + "</p>").join("");
  document.getElementById("brief").textContent = data.brief;
  document.getElementById("offers").innerHTML = offers.map((offer) =>
    "<article class='row'><div><span class='role'>" + offer.agent + "</span><strong>" +
    (titles[offer.topic] || "Offer") + "</strong><div class='muted'>" + offer.statement + "</div><div>" +
    offer.state + "</div></div><div>" + offer.price + "<br>" +
    (offer.state === "pending"
      ? "<button type='button' data-approve='" + offer.id + "'>Approve</button> <button type='button' class='ghost' data-decline='" + offer.id + "'>Decline</button>"
      : "Kept in this browser") +
    "</div></article>").join("") + queuedPlan.map((line) =>
    "<article class='row'><div><span class='role'>" + line.agent + "</span>" + line.statement +
    "<div>queued in this browser</div></div><div>Not booked</div></article>").join("");
  document.getElementById("marketing").innerHTML =
    "<article class='row'><div><span class='role'>marketing</span>[SIM] [marketing] Sample email draft: prime hours from the baked books. Not published.</div><div id='market-state'>pending</div></article>";
  document.getElementById("inbox").innerHTML = data.inbox.map((message) =>
    "<article class='row'><div><span class='role'>" + message.agent + "</span><strong>" + message.kind +
    "</strong> " + message.player + "<div class='muted'>" + message.body + "</div><div>" + message.text +
    "</div></div><div>" + message.status + "</div></article>").join("");
  document.getElementById("rates").innerHTML = data.card.map((row) =>
    "<p>" + row.label + " · " + row.price + "</p>").join("");
  document.getElementById("growth-tasks").innerHTML = data.growth_tasks.map((task) =>
    "<article class='row' data-growth='" + task.agent + "'><div><span class='role'>" + task.agent +
    "</span>" + task.statement + "</div><div class='growth-status'>" + task.status + "</div></article>").join("");
  document.getElementById("growth-notes").innerHTML = data.growth_notes.map((note) =>
    "<p><span class='role'>" + note.agent + "</span>" + note.kind + ": " + note.text + "</p>").join("");
}

const fullTour = [
  "SAMPLE DATA. You picked full replacement. You manage the sample. It does not send messages or charge a card.",
  "The morning line is what the sample already did and what it will not do without a person.",
  "The large figure is incremental lift: treated members minus the 20 percent holdout, with a 95 percent range. Linked revenue underneath is not lift. If the month is below the $2,000 to $3,000 band, say so.",
  "Ask a baked question. A sentence is here only because every digit was in the books when the bundle was built. Queue this adds a row in this browser. It does not book.",
  "The queue lists plays by agent. Approve and decline stay on this computer. Nothing is sent.",
  "The marketing line can be marked queued here. It is not published.",
  "The finance button shows a refusal. Payments stay on explicit approval.",
  "The rate card is the sample. This demo does not book a court."
];
const growthTour = [
  "SAMPLE DATA. You picked Growth mode. The club keeps its booking file. This demo reads a sample export and stages work.",
  "The sales task names a booking to create in the source system and a price from the sample card. The file's own price was ignored.",
  "The retention task stays staged. The sample re-read file does not contain it.",
  "Price and hours replies use the card. The complaint has no answer.",
  "Clinic fill on this sample is zero upcoming clinics. The sample did not invent one.",
  "Re-read the sample export. Only a task whose row came back flips its label in this browser.",
  "There is no checkout link on this page. Nothing is charged.",
  "Full replacement is the other button. The club chose."
];

function openTour(steps, screen) {
  tour = steps;
  tourIndex = 0;
  show(screen);
  document.getElementById("tour").classList.remove("hidden");
  document.getElementById("tour-step").textContent = tour[0];
}

document.getElementById("pick-full").addEventListener("click", () => show("desk"));
document.getElementById("pick-growth").addEventListener("click", () => show("growth"));
document.getElementById("show-desk").addEventListener("click", () => show("desk"));
document.getElementById("show-growth").addEventListener("click", () => show("growth"));
document.getElementById("tour-full").addEventListener("click", () => openTour(fullTour, "desk"));
document.getElementById("tour-growth").addEventListener("click", () => openTour(growthTour, "growth"));
document.getElementById("tour-next").addEventListener("click", () => {
  tourIndex += 1;
  if (tourIndex >= tour.length) {
    document.getElementById("tour").classList.add("hidden");
    return;
  }
  document.getElementById("tour-step").textContent = tour[tourIndex];
  if (tour === fullTour && tourIndex === 7) document.getElementById("card").scrollIntoView();
  if (tour === growthTour && tourIndex === 5) document.getElementById("reread").click();
});
document.getElementById("tour-stop").addEventListener("click", () => {
  document.getElementById("tour").classList.add("hidden");
});
document.body.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.dataset.approve) {
    const offer = offers.find((row) => row.id === target.dataset.approve);
    if (offer) offer.state = "approved in this browser";
    render();
  }
  if (target.dataset.decline) {
    const offer = offers.find((row) => row.id === target.dataset.decline);
    if (offer) offer.state = "declined in this browser";
    render();
  }
  if (target.dataset.ask) {
    const found = data.ask.find((item) => item.id === target.dataset.ask);
    const box = document.getElementById("plan");
    box.innerHTML = found.lines.map((line, index) =>
      "<article class='row'><div><span class='role'>" + line.agent + "</span>" + line.statement +
      "</div><div><button type='button' data-queue='" + target.dataset.ask + "' data-index='" + index +
      "'>Queue this</button></div></article>").join("");
  }
  if (target.dataset.queue && target.dataset.index) {
    const found = data.ask.find((item) => item.id === target.dataset.queue);
    const line = found.lines[Number(target.dataset.index)];
    queuedPlan.push({agent: line.agent, statement: line.statement});
    render();
  }
});
document.getElementById("show-refusal").addEventListener("click", () => {
  document.getElementById("refusal").textContent = data.refusal;
});
document.getElementById("reread").addEventListener("click", () => {
  const rows = document.querySelectorAll("[data-growth='sales'] .growth-status");
  rows.forEach((node) => { node.textContent = "confirmed in this browser"; });
  document.getElementById("reread-line").textContent =
    "The sample re-read matched the sales task's player, court, start, and card price. The retention task stayed staged. Nothing was written to a file.";
});
render();
