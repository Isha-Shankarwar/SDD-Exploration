(function () {
  "use strict";

  const api = window.FollowUpTracker;
  const output = document.getElementById("test-output");
  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (!condition) throw new Error(message);
  }

  function test(name, callback) {
    try {
      callback();
      passed += 1;
      output.insertAdjacentHTML("beforeend", `<p>PASS: ${name}</p>`);
    } catch (error) {
      failed += 1;
      output.insertAdjacentHTML("beforeend", `<p>FAIL: ${name} - ${error.message}</p>`);
    }
  }

  test("seed state has 3 RMs, 1 Team Lead, and 10 follow-ups", () => {
    const state = api.createSeedState();
    assert(state.profiles.relationshipManagers.length === 3, "Expected 3 RMs");
    assert(Boolean(state.profiles.teamLead), "Expected one Team Lead");
    assert(state.followUps.length === 10, "Expected 10 follow-ups");
  });

  test("required fields reject missing client name", () => {
    const errors = api.validateFollowUp({ clientName: " ", dueDate: "2026-12-24", note: "Call client" });
    assert(Boolean(errors.clientName), "Expected client-name error");
  });

  test("required fields reject missing due date", () => {
    const errors = api.validateFollowUp({ clientName: "Acme", dueDate: "", note: "Call client" });
    assert(Boolean(errors.dueDate), "Expected due-date error");
  });

  test("required fields reject missing note", () => {
    const errors = api.validateFollowUp({ clientName: "Acme", dueDate: "2026-12-24", note: " " });
    assert(Boolean(errors.note), "Expected note error");
  });

  test("valid creation assigns active RM and persists open status", () => {
    const state = api.createSeedState();
    const result = api.createFollowUp(state, "rm-1", {
      clientName: " Test Client ",
      dueDate: "2026-12-24",
      note: " Test note "
    });
    assert(result.ok, result.error || "Expected creation success");
    assert(result.followUp.creatorId === "rm-1", "Expected rm-1 creator");
    assert(result.followUp.status === "open", "Expected open status");
  });

  test("follow-ups sort by due date ascending", () => {
    const state = api.createSeedState();
    const items = api.getRmFollowUps(state, "rm-1");
    for (let index = 1; index < items.length; index += 1) {
      assert(items[index - 1].dueDate <= items[index].dueDate, "List is not sorted");
    }
  });

  test("past date is overdue and today is not overdue", () => {
    const yesterday = "2026-12-22";
    assert(api.isOverdue({ status: "open", dueDate: yesterday }, "2026-12-23"), "Past date should be overdue");
    assert(!api.isOverdue({ status: "open", dueDate: "2026-12-23" }, "2026-12-23"), "Today should not be overdue");
  });

  test("closed follow-ups are excluded from team overdue", () => {
    const state = api.createSeedState();
    const item = state.followUps.find((followUp) => followUp.status === "open");
    item.dueDate = "2020-01-01";
    const other = state.followUps.find((followUp) => followUp.status === "closed");
    other.dueDate = "2020-01-01";
    const overdue = api.getTeamOverdueFollowUps(state, "2026-12-23");
    assert(overdue.some((followUp) => followUp.id === item.id), "Open overdue item missing");
    assert(!overdue.some((followUp) => followUp.id === other.id), "Closed item should be excluded");
  });

  test("only creator can edit a follow-up", () => {
    const state = api.createSeedState();
    const item = state.followUps.find((followUp) => followUp.creatorId === "rm-1");
    const denied = api.editFollowUp(state, "rm-2", item.id, {
      clientName: "Changed",
      dueDate: "2026-12-24",
      note: "Changed"
    });
    assert(!denied.ok, "Cross-RM edit should be denied");
  });

  test("creator can edit validated fields", () => {
    const state = api.createSeedState();
    const item = state.followUps.find((followUp) => followUp.creatorId === "rm-1");
    const result = api.editFollowUp(state, "rm-1", item.id, {
      clientName: "Changed",
      dueDate: "2026-12-24",
      note: "Changed note"
    });
    assert(result.ok, "Creator edit should succeed");
    assert(item.clientName === "Changed", "Client name was not updated");
  });

  test("only creator can close a follow-up", () => {
    const state = api.createSeedState();
    const item = state.followUps.find((followUp) => followUp.status === "open" && followUp.creatorId === "rm-1");
    const denied = api.closeFollowUp(state, "rm-2", item.id);
    assert(!denied.ok, "Cross-RM close should be denied");
  });

  test("creator can close and reopen", () => {
    const state = api.createSeedState();
    const item = state.followUps.find((followUp) => followUp.status === "open" && followUp.creatorId === "rm-1");
    const closed = api.closeFollowUp(state, "rm-1", item.id);
    assert(closed.ok && item.status === "closed", "Close should succeed");
    const reopened = api.reopenFollowUp(state, "rm-1", item.id);
    assert(reopened.ok && item.status === "open", "Reopen should succeed");
  });

  test("only creator can reopen a follow-up", () => {
    const state = api.createSeedState();
    const item = state.followUps.find((followUp) => followUp.status === "closed");
    const denied = api.reopenFollowUp(state, "rm-2", item.id);
    assert(!denied.ok, "Cross-RM reopen should be denied");
  });

  test("invalid localStorage falls back to seed data", () => {
    const memory = {
      getItem() { return "{bad-json"; },
      setItem() {}
    };
    const state = api.loadState(memory);
    assert(state.followUps.length === 10, "Fallback should contain 10 follow-ups");
  });

  test("valid state persists and reloads", () => {
    const memory = new Map();
    const storage = {
      getItem(key) { return memory.get(key) || null; },
      setItem(key, value) { memory.set(key, value); }
    };
    const state = api.createSeedState();
    api.saveState(storage, state);
    const reloaded = api.loadState(storage);
    assert(reloaded.followUps.length === state.followUps.length, "Reloaded state mismatch");
  });

  output.insertAdjacentHTML(
    "beforeend",
    `<h2>${passed} passed, ${failed} failed</h2>`
  );
  if (failed) document.title = "Tests failed";
  else document.title = "Tests passed";
})();
