(function () {
  "use strict";

  const STORAGE_KEY = "client-follow-up-tracker:v1";

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function toLocalIso(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function getLocalToday() {
    return toLocalIso(new Date());
  }

  function offsetDate(days) {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return toLocalIso(date);
  }

  function createSeedState() {
    const now = new Date().toISOString();
    const relationshipManagers = [
      { id: "rm-1", name: "Aisha Shah" },
      { id: "rm-2", name: "Marcus Lee" },
      { id: "rm-3", name: "Priya Nair" }
    ];
    const followUps = [
      ["Northwind Health", -8, "Confirm renewal terms", "rm-1", "open"],
      ["Brighton Retail", 2, "Send implementation checklist", "rm-1", "open"],
      ["Cedar Group", -3, "Review client concerns", "rm-1", "open"],
      ["Harbor Capital", 7, "Prepare quarterly review", "rm-1", "closed"],
      ["Atlas Industries", -5, "Follow up on proposal", "rm-2", "open"],
      ["Summit Foods", 1, "Share revised timeline", "rm-2", "open"],
      ["Pioneer Labs", -12, "Resolve contract question", "rm-2", "open"],
      ["Bluebird Media", 10, "Schedule onboarding", "rm-3", "open"],
      ["Riverstone Bank", -2, "Complete risk follow-up", "rm-3", "open"],
      ["Evergreen Energy", 4, "Confirm next meeting", "rm-3", "closed"]
    ].map((item, index) => ({
      id: `follow-up-${index + 1}`,
      clientName: item[0],
      dueDate: offsetDate(item[1]),
      note: item[2],
      creatorId: item[3],
      status: item[4],
      createdAt: now,
      updatedAt: now
    }));

    return {
      version: 1,
      activeRmId: "rm-1",
      profiles: {
        relationshipManagers,
        teamLead: { id: "lead-1", name: "Team Lead Morgan" }
      },
      followUps
    };
  }

  function isValidIsoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return false;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day;
  }

  function validateFollowUp(input) {
    const errors = {};
    if (!(input.clientName || "").trim()) errors.clientName = "Enter a client name.";
    if (!isValidIsoDate(input.dueDate)) errors.dueDate = "Enter a valid due date.";
    if (!(input.note || "").trim()) errors.note = "Enter a follow-up note.";
    return errors;
  }

  function isOverdue(followUp, today) {
    return followUp.status === "open" &&
      isValidIsoDate(followUp.dueDate) &&
      followUp.dueDate < (today || getLocalToday());
  }

  function sortByDueDate(left, right) {
    if (left.dueDate !== right.dueDate) {
      return left.dueDate.localeCompare(right.dueDate);
    }
    return String(left.createdAt).localeCompare(String(right.createdAt));
  }

  function getRmFollowUps(state, rmId) {
    return state.followUps
      .filter((item) => item.creatorId === rmId)
      .sort(sortByDueDate);
  }

  function getTeamOverdueFollowUps(state, today) {
    return state.followUps
      .filter((item) => isOverdue(item, today))
      .sort(sortByDueDate);
  }

  function loadState(storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const state = JSON.parse(raw);
      if (state.version !== 1 ||
          !state.profiles ||
          !Array.isArray(state.followUps)) return createSeedState();
      return state;
    } catch (_error) {
      return createSeedState();
    }
  }

  function saveState(storage, state) {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function resetState(storage) {
    const state = createSeedState();
    saveState(storage, state);
    return state;
  }

  function makeId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `follow-up-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }

  function createFollowUp(state, actorId, input) {
    const errors = validateFollowUp(input);
    if (Object.keys(errors).length) return { ok: false, errors };

    const now = new Date().toISOString();
    const followUp = {
      id: makeId(),
      clientName: input.clientName.trim(),
      dueDate: input.dueDate,
      note: input.note.trim(),
      creatorId: actorId,
      status: "open",
      createdAt: now,
      updatedAt: now
    };
    state.followUps.push(followUp);
    return { ok: true, followUp };
  }

  function editFollowUp(state, actorId, id, input) {
    const followUp = state.followUps.find((item) => item.id === id);
    if (!followUp) return { ok: false, error: "Follow-up not found." };
    if (followUp.creatorId !== actorId) return { ok: false, error: "Only the creator may edit this follow-up." };

    const errors = validateFollowUp(input);
    if (Object.keys(errors).length) return { ok: false, errors };

    followUp.clientName = input.clientName.trim();
    followUp.dueDate = input.dueDate;
    followUp.note = input.note.trim();
    followUp.updatedAt = new Date().toISOString();
    return { ok: true, followUp };
  }

  function closeFollowUp(state, actorId, id) {
    const followUp = state.followUps.find((item) => item.id === id);
    if (!followUp) return { ok: false, error: "Follow-up not found." };
    if (followUp.creatorId !== actorId) return { ok: false, error: "Only the creator may close this follow-up." };
    if (followUp.status === "closed") return { ok: false, error: "This follow-up is already closed." };
    followUp.status = "closed";
    followUp.updatedAt = new Date().toISOString();
    return { ok: true, followUp };
  }

  function reopenFollowUp(state, actorId, id) {
    const followUp = state.followUps.find((item) => item.id === id);
    if (!followUp) return { ok: false, error: "Follow-up not found." };
    if (followUp.creatorId !== actorId) return { ok: false, error: "Only the creator may reopen this follow-up." };
    if (followUp.status === "open") return { ok: false, error: "This follow-up is already open." };
    followUp.status = "open";
    followUp.updatedAt = new Date().toISOString();
    return { ok: true, followUp };
  }

  const api = {
    STORAGE_KEY,
    createSeedState,
    getLocalToday,
    isValidIsoDate,
    validateFollowUp,
    isOverdue,
    sortByDueDate,
    getRmFollowUps,
    getTeamOverdueFollowUps,
    loadState,
    saveState,
    resetState,
    createFollowUp,
    editFollowUp,
    closeFollowUp,
    reopenFollowUp
  };

  window.FollowUpTracker = api;

  function getProfileName(state, rmId) {
    const profile = state.profiles.relationshipManagers.find((item) => item.id === rmId);
    return profile ? profile.name : "Relationship Manager";
  }

  function initializeApp() {
    if (!document.getElementById("rm-view-button")) return;
    const storage = window.localStorage;
    let state = loadState(storage);
    saveState(storage, state);

    const rmViewButton = document.getElementById("rm-view-button");
    const teamViewButton = document.getElementById("team-view-button");
    const rmView = document.getElementById("rm-view");
    const teamView = document.getElementById("team-view");
    const rmHeading = document.querySelector("#rm-view .section-heading h2");
    const openList = document.getElementById("open-list");
    const closedList = document.getElementById("closed-list");
    const teamOverdueList = document.getElementById("team-overdue-list");
    const formPanel = document.getElementById("form-panel");
    const form = document.getElementById("follow-up-form");
    const editId = document.getElementById("edit-id");
    const clientName = document.getElementById("client-name");
    const dueDate = document.getElementById("due-date");
    const note = document.getElementById("note");
    const status = document.getElementById("app-status");

    rmHeading.textContent = getProfileName(state, state.activeRmId);

    function setStatus(message) {
      status.textContent = message;
    }

    function clearErrors() {
      document.getElementById("client-name-error").textContent = "";
      document.getElementById("due-date-error").textContent = "";
      document.getElementById("note-error").textContent = "";
      clientName.removeAttribute("aria-invalid");
      dueDate.removeAttribute("aria-invalid");
      note.removeAttribute("aria-invalid");
    }

    function showErrors(errors) {
      clearErrors();
      if (errors.clientName) {
        document.getElementById("client-name-error").textContent = errors.clientName;
        clientName.setAttribute("aria-invalid", "true");
      }
      if (errors.dueDate) {
        document.getElementById("due-date-error").textContent = errors.dueDate;
        dueDate.setAttribute("aria-invalid", "true");
      }
      if (errors.note) {
        document.getElementById("note-error").textContent = errors.note;
        note.setAttribute("aria-invalid", "true");
      }
    }

    function escapeHtml(value) {
      const element = document.createElement("span");
      element.textContent = value;
      return element.innerHTML;
    }

    function formatDate(value) {
      const [year, month, day] = value.split("-").map(Number);
      return new Intl.DateTimeFormat(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }).format(new Date(year, month - 1, day));
    }

    function renderCard(item, teamMode) {
      const creator = state.profiles.relationshipManagers.find((profile) => profile.id === item.creatorId);
      const isOwner = item.creatorId === state.activeRmId;
      const overdue = isOverdue(item, getLocalToday());
      const actions = [];
      if (!teamMode && isOwner && item.status === "open") {
        actions.push(`<button class="action-button" type="button" data-action="edit" data-id="${escapeHtml(item.id)}">Edit</button>`);
        actions.push(`<button class="action-button danger" type="button" data-action="close" data-id="${escapeHtml(item.id)}">Close</button>`);
      }
      if (!teamMode && isOwner && item.status === "closed") {
        actions.push(`<button class="action-button" type="button" data-action="reopen" data-id="${escapeHtml(item.id)}">Reopen</button>`);
      }

      return `
        <article class="follow-up-card ${overdue ? "overdue" : ""} ${item.status === "closed" ? "closed" : ""}">
          <div>
            <h4>${escapeHtml(item.clientName)}${overdue ? '<span class="overdue-badge">Overdue</span>' : ""}</h4>
            <p>${escapeHtml(item.note)}</p>
            <p class="follow-up-meta">
              Due ${formatDate(item.dueDate)}
              ${teamMode ? ` · ${escapeHtml(creator ? creator.name : "Unknown RM")}` : ""}
            </p>
          </div>
          <div class="card-actions">${actions.join("")}</div>
        </article>
      `;
    }

    function renderRmLists() {
      const rmItems = getRmFollowUps(state, state.activeRmId);
      const openItems = rmItems.filter((item) => item.status === "open");
      const closedItems = rmItems.filter((item) => item.status === "closed");
      openList.innerHTML = openItems.length
        ? openItems.map((item) => renderCard(item, false)).join("")
        : '<div class="empty-state">No open follow-ups. Add one to get started.</div>';
      closedList.innerHTML = closedItems.length
        ? closedItems.map((item) => renderCard(item, false)).join("")
        : '<div class="empty-state">No closed follow-ups.</div>';
    }

    function renderTeamOverdue() {
      const items = getTeamOverdueFollowUps(state, getLocalToday());
      teamOverdueList.innerHTML = items.length
        ? items.map((item) => renderCard(item, true)).join("")
        : '<div class="empty-state">No overdue team follow-ups.</div>';
    }

    function render() {
      renderRmLists();
      renderTeamOverdue();
    }

    function openForm(item) {
      clearErrors();
      setStatus("");
      formPanel.hidden = false;
      if (item) {
        editId.value = item.id;
        clientName.value = item.clientName;
        dueDate.value = item.dueDate;
        note.value = item.note;
        document.getElementById("form-title").textContent = "Edit follow-up";
      } else {
        editId.value = "";
        form.reset();
        document.getElementById("form-title").textContent = "New follow-up";
      }
      clientName.focus();
    }

    function closeForm() {
      form.reset();
      editId.value = "";
      clearErrors();
      formPanel.hidden = true;
    }

    rmViewButton.addEventListener("click", () => {
      rmView.hidden = false;
      teamView.hidden = true;
      rmViewButton.classList.add("active");
      teamViewButton.classList.remove("active");
    });

    teamViewButton.addEventListener("click", () => {
      rmView.hidden = true;
      teamView.hidden = false;
      teamViewButton.classList.add("active");
      rmViewButton.classList.remove("active");
      renderTeamOverdue();
    });

    document.getElementById("show-form-button").addEventListener("click", () => openForm());
    document.getElementById("cancel-form-button").addEventListener("click", closeForm);
    document.getElementById("reset-button").addEventListener("click", () => {
      state = resetState(storage);
      closeForm();
      setStatus("Sample data restored.");
      rmHeading.textContent = getProfileName(state, state.activeRmId);
      render();
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = {
        clientName: clientName.value,
        dueDate: dueDate.value,
        note: note.value
      };
      const editing = Boolean(editId.value);
      const result = editing
        ? editFollowUp(state, state.activeRmId, editId.value, input)
        : createFollowUp(state, state.activeRmId, input);

      if (!result.ok) {
        if (result.errors) showErrors(result.errors);
        else setStatus(result.error);
        return;
      }

      saveState(storage, state);
      closeForm();
      setStatus(editing ? "Follow-up updated." : "Follow-up saved.");
      render();
    });

    [openList, closedList].forEach((list) => {
      list.addEventListener("click", (event) => {
        const button = event.target.closest("[data-action]");
        if (!button) return;
        const id = button.dataset.id;
        const action = button.dataset.action;
        let result;
        if (action === "edit") {
          const item = state.followUps.find((followUp) => followUp.id === id);
          if (item) openForm(item);
          return;
        }
        if (action === "close") result = closeFollowUp(state, state.activeRmId, id);
        if (action === "reopen") result = reopenFollowUp(state, state.activeRmId, id);
        if (!result.ok) {
          setStatus(result.error);
          return;
        }
        saveState(storage, state);
        setStatus(action === "close" ? "Follow-up closed." : "Follow-up reopened.");
        render();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !formPanel.hidden) closeForm();
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp);
  } else {
    initializeApp();
  }
})();
