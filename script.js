(function () {
    'use strict';

    var panesEl = document.getElementById('panes');
    var tabBarEl = document.getElementById('tabBar');
    var sidebarEl = document.getElementById('sidebar');
    var ideBodyEl = document.querySelector('.ide-body');
    var statusFileEl = document.getElementById('statusFile');
    var statusLangEl = document.getElementById('statusLang');

    var panes = {};
    Array.prototype.forEach.call(panesEl.querySelectorAll('.pane'), function (pane) {
        panes[pane.dataset.file] = pane;
    });

    var openTabs = ['readme'];
    var activeTab = 'readme';

    function renderTabs() {
        tabBarEl.innerHTML = '';
        openTabs.forEach(function (key) {
            var pane = panes[key];
            if (!pane) return;

            var tab = document.createElement('div');
            tab.className = 'tab' + (key === activeTab ? ' active' : '');

            var select = document.createElement('button');
            select.className = 'tab-select';
            select.textContent = pane.dataset.label;
            select.addEventListener('click', function () {
                setActive(key);
            });

            var close = document.createElement('button');
            close.className = 'tab-close';
            close.textContent = '×';
            close.setAttribute('aria-label', 'Close ' + pane.dataset.label);
            close.addEventListener('click', function (e) {
                e.stopPropagation();
                closeTab(key);
            });

            tab.appendChild(select);
            tab.appendChild(close);
            tabBarEl.appendChild(tab);
        });
    }

    function setActive(key) {
        if (!panes[key]) return;
        activeTab = key;

        Object.keys(panes).forEach(function (k) {
            panes[k].classList.toggle('active', k === key);
        });

        Array.prototype.forEach.call(document.querySelectorAll('.tree-file'), function (btn) {
            btn.classList.toggle('active', btn.dataset.open === key);
        });

        statusFileEl.textContent = panes[key].dataset.label;
        statusLangEl.textContent = panes[key].dataset.lang;

        renderTabs();
    }

    function openFile(key) {
        if (!panes[key]) return;
        if (openTabs.indexOf(key) === -1) {
            openTabs.push(key);
        }
        setActive(key);
    }

    function closeTab(key) {
        var idx = openTabs.indexOf(key);
        if (idx === -1) return;
        openTabs.splice(idx, 1);

        if (openTabs.length === 0) {
            openTabs.push('readme');
            setActive('readme');
            return;
        }

        if (activeTab === key) {
            var next = openTabs[idx] || openTabs[idx - 1] || openTabs[0];
            setActive(next);
        } else {
            renderTabs();
        }
    }

    function closeSidebarMobile() {
        ideBodyEl.classList.remove('sidebar-open');
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (el) {
        el.addEventListener('click', function (e) {
            e.preventDefault();
            openFile(el.dataset.open);
            if (window.innerWidth <= 880) {
                closeSidebarMobile();
            }
        });
    });

    var sidebarToggle = document.getElementById('sidebarToggle');
    var sidebarBackdrop = document.getElementById('sidebarBackdrop');

    sidebarToggle.addEventListener('click', function () {
        ideBodyEl.classList.toggle('sidebar-open');
    });

    sidebarBackdrop.addEventListener('click', closeSidebarMobile);

    var projectsToggle = document.getElementById('projectsToggle');
    projectsToggle.addEventListener('click', function () {
        projectsToggle.closest('.tree-folder').classList.toggle('collapsed');
    });

    renderTabs();
    setActive('readme');
})();
