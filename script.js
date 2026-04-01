function fcfs() {
    let at = document.getElementById("arrival").value.split(",").map(Number);
    let bt = document.getElementById("burst").value.split(",").map(Number);

    let n = at.length;
    let ct = [], tat = [], wt = [];

    ct[0] = at[0] + bt[0];

    for (let i = 1; i < n; i++) {
        ct[i] = Math.max(ct[i - 1], at[i]) + bt[i];
    }

    for (let i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
    }

    display(at, bt, ct, tat, wt);
}

function sjf() {
    let at = document.getElementById("arrival").value.split(",").map(Number);
    let bt = document.getElementById("burst").value.split(",").map(Number);

    let n = at.length;
    let completed = Array(n).fill(false);
    let ct = Array(n), tat = [], wt = [];

    let time = 0, done = 0;

    while (done < n) {
        let idx = -1;
        let minBT = Infinity;

        for (let i = 0; i < n; i++) {
            if (at[i] <= time && !completed[i] && bt[i] < minBT) {
                minBT = bt[i];
                idx = i;
            }
        }

        if (idx === -1) {
            time++;
        } else {
            time += bt[idx];
            ct[idx] = time;
            completed[idx] = true;
            done++;
        }
    }

    for (let i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
    }

    display(at, bt, ct, tat, wt);
}

function priority() {
    let at = document.getElementById("arrival").value.split(",").map(Number);
    let bt = document.getElementById("burst").value.split(",").map(Number);
    let pr = document.getElementById("priority").value.split(",").map(Number);

    let n = at.length;
    let completed = Array(n).fill(false);
    let ct = Array(n), tat = [], wt = [];

    let time = 0, done = 0;

    while (done < n) {
        let idx = -1;
        let highest = Infinity;

        for (let i = 0; i < n; i++) {
            if (at[i] <= time && !completed[i] && pr[i] < highest) {
                highest = pr[i];
                idx = i;
            }
        }

        if (idx === -1) {
            time++;
        } else {
            time += bt[idx];
            ct[idx] = time;
            completed[idx] = true;
            done++;
        }
    }

    for (let i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
    }

    display(at, bt, ct, tat, wt);
}

function rr() {
    let at = document.getElementById("arrival").value.split(",").map(Number);
    let bt = document.getElementById("burst").value.split(",").map(Number);
    let tq = Number(document.getElementById("tq").value);

    let n = bt.length;
    let rem = [...bt];
    let ct = Array(n).fill(0);

    let time = 0;

    while (true) {
        let done = true;

        for (let i = 0; i < n; i++) {
            if (rem[i] > 0) {
                done = false;

                if (rem[i] > tq) {
                    time += tq;
                    rem[i] -= tq;
                } else {
                    time += rem[i];
                    ct[i] = time;
                    rem[i] = 0;
                }
            }
        }

        if (done) break;
    }

    let tat = [], wt = [];

    for (let i = 0; i < n; i++) {
        tat[i] = ct[i] - at[i];
        wt[i] = tat[i] - bt[i];
    }

    display(at, bt, ct, tat, wt);
}

function display(at, bt, ct, tat, wt) {
    let html = `<table>
    <tr>
        <th>P</th><th>AT</th><th>BT</th>
        <th>CT</th><th>TAT</th><th>WT</th>
    </tr>`;

    for (let i = 0; i < at.length; i++) {
        html += `<tr>
        <td>P${i+1}</td>
        <td>${at[i]}</td>
        <td>${bt[i]}</td>
        <td>${ct[i]}</td>
        <td>${tat[i]}</td>
        <td>${wt[i]}</td>
        </tr>`;
    }

    html += `</table>`;

    document.getElementById("output").innerHTML = html;
}