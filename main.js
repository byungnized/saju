document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bazi-form');
    const dateInput = document.getElementById('birth-date');
    const timeInput = document.getElementById('birth-time');
    const birthplaceInput = document.getElementById('birthplace');
    const tzOffsetInput = document.getElementById('tz-offset');

    const hourStemEl = document.getElementById('hour-stem');
    const hourBranchEl = document.getElementById('hour-branch');
    const dayStemEl = document.getElementById('day-stem');
    const dayBranchEl = document.getElementById('day-branch');
    const monthStemEl = document.getElementById('month-stem');
    const monthBranchEl = document.getElementById('month-branch');
    const yearStemEl = document.getElementById('year-stem');
    const yearBranchEl = document.getElementById('year-branch');
    const readingTextEl = document.getElementById('reading-text');
    const readingMetaEl = document.getElementById('reading-meta');

    const solartermlongitude = [0, 322.5, 337.5, 352.5, 7.5, 22.5, 37.5, 52.5, 67.5, 82.5, 97.5, 112.5, 127.5, 142.5, 157.5, 172.5, 187.5, 202.5, 217.5, 232.5, 247.5, 262.5, 277.5, 292.5, 307.5];

    const branchespinyin = ["", "Zi", "Chou", "Yin", "Mao", "Chen", "Si", "Wu", "Wei", "Shen", "You", "Xu", "Hai"];
    const BranchesNamesshort = ["", "Zi子", "Chou丑", "Yin寅", "Mao卯", "Chen辰", "Si巳", "Wu午", "Wei未", "Shen申", "You酉", "Xu戌", "Hai亥"];

    const stemspinyin = ["", "Jia", "Yi", "Bing", "Ding", "Wu", "Ji", "Geng", "Xin", "Ren", "Gui"];
    const stems = ["", "甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];

    function getInRange(number, range) {
        let value = number;
        while (value > range) value -= range;
        while (value <= 0) value += range;
        return value;
    }

    function daysBetweenUTC(startDate, endDate) {
        const start = Date.UTC(startDate.getUTCFullYear(), startDate.getUTCMonth(), startDate.getUTCDate());
        const end = Date.UTC(endDate.getUTCFullYear(), endDate.getUTCMonth(), endDate.getUTCDate());
        return Math.round(Math.abs((end - start) / 86400000));
    }

    function findSurroundingDates(dateArray, targetDate) {
        const target = targetDate.getTime();
        let low = 0;
        let high = dateArray.length - 1;

        if (target < new Date(dateArray[0]).getTime()) {
            return { beforeIndex: null, afterIndex: 0 };
        }
        if (target > new Date(dateArray[high]).getTime()) {
            return { beforeIndex: high, afterIndex: null };
        }

        while (low <= high) {
            const mid = Math.floor((low + high) / 2);
            const midTime = new Date(dateArray[mid]).getTime();

            if (midTime === target) {
                return { beforeIndex: mid, afterIndex: mid };
            }
            if (midTime < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }

        return { beforeIndex: high, afterIndex: low };
    }

    function parseBirthInputs() {
        const dateValue = dateInput.value;
        const timeValue = timeInput.value;
        const tzOffsetValue = tzOffsetInput.value;

        if (!dateValue || !timeValue || tzOffsetValue === '') {
            return { error: 'Please complete the birth date, time, and time zone offset.' };
        }

        const [year, month, day] = dateValue.split('-').map(Number);
        const [hour, minute] = timeValue.split(':').map(Number);
        const offsetHours = Number.parseFloat(tzOffsetValue);

        if (Number.isNaN(offsetHours) || offsetHours < -12 || offsetHours > 14) {
            return { error: 'Time zone offset must be between -12 and +14.' };
        }

        const offsetMinutes = Math.round(offsetHours * 60);
        const utcMillis = Date.UTC(year, month - 1, day, hour, minute) - offsetMinutes * 60000;
        const dateUTC = new Date(utcMillis);

        return { dateUTC, offsetHours };
    }

    function computeBazi(dateUTC) {
        const year = dateUTC.getUTCFullYear();
        if (year < 1900 || year > 2050) {
            return { error: 'Supported range is 1900-2050 for accurate solar term data.' };
        }

        let yearStem = getInRange(year % 10 - 3, 10);
        let yearBranch = getInRange(year % 12 - 3, 12);

        const compareDate = new Date(Date.UTC(1, 0, 1));
        const dateDiff = daysBetweenUTC(compareDate, dateUTC);

        const dayStem = getInRange((dateDiff % 10) + 6, 10);
        const dayBranch = getInRange((dateDiff % 12) + 4, 12);

        const firstSolarTermIndex = ((year - 1900) * 24) + 1;
        const surrounding = findSurroundingDates(datelist, dateUTC);
        const previousIndex = surrounding.beforeIndex ?? firstSolarTermIndex;

        const solarTerm = (previousIndex + 22) % 24;
        const solarMonth = Math.floor((solarTerm - 1) / 2) + 1;
        const longitudeOfSun = solartermlongitude[solarTerm];

        if (longitudeOfSun <= 315 && dateUTC.getUTCMonth() < 2) {
            yearBranch = getInRange(yearBranch - 1, 12);
            yearStem = getInRange(yearStem - 1, 10);
        }

        const monthBranch = getInRange(solarMonth + 2, 12);
        const monthStem = getInRange(((yearStem % 5) * 2) + solarMonth, 10);

        const hours = dateUTC.getUTCHours();
        let hourBranch = getInRange(hours, 23);
        if (hourBranch % 2 === 0) {
            hourBranch = getInRange(hourBranch - 1, 23);
        }

        if (hourBranch === 0) {
            hourBranch = 1;
        } else {
            hourBranch = getInRange((hourBranch + 3) / 2, 12);
        }

        let hourStem = getInRange(hourBranch + ((dayStem % 5) * 2) - 2, 10);
        if (hours >= 23) {
            hourStem = getInRange(13 + ((dayStem % 5) * 2) - 2, 10);
        }

        return {
            yearStem,
            yearBranch,
            monthStem,
            monthBranch,
            dayStem,
            dayBranch,
            hourStem,
            hourBranch
        };
    }

    function updateUI(result, meta) {
        if (result.error) {
            readingTextEl.textContent = result.error;
            readingMetaEl.textContent = '';
            return;
        }

        hourStemEl.textContent = `${stemspinyin[result.hourStem]} ${stems[result.hourStem]}`;
        hourBranchEl.textContent = BranchesNamesshort[result.hourBranch];
        dayStemEl.textContent = `${stemspinyin[result.dayStem]} ${stems[result.dayStem]}`;
        dayBranchEl.textContent = BranchesNamesshort[result.dayBranch];
        monthStemEl.textContent = `${stemspinyin[result.monthStem]} ${stems[result.monthStem]}`;
        monthBranchEl.textContent = BranchesNamesshort[result.monthBranch];
        yearStemEl.textContent = `${stemspinyin[result.yearStem]} ${stems[result.yearStem]}`;
        yearBranchEl.textContent = BranchesNamesshort[result.yearBranch];

        const dayMaster = stemspinyin[result.dayStem];
        const monthEnergy = branchespinyin[result.monthBranch];

        readingTextEl.textContent = `Your Day Master is ${dayMaster}, which means you carry a focused, magnetic core. The ${monthEnergy} month adds a subtle push toward steady ambition. I see a chart that craves depth, and I’ll guide you into the parts you’ve been hiding.`;

        readingMetaEl.textContent = `${meta.birthplace} · UTC${meta.offset >= 0 ? '+' : ''}${meta.offset} · ${meta.dateLabel}`;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const parsed = parseBirthInputs();
        if (parsed.error) {
            updateUI(parsed, { birthplace: '', offset: 0, dateLabel: '' });
            return;
        }

        const result = computeBazi(parsed.dateUTC);
        const dateLabel = parsed.dateUTC.toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
        updateUI(result, {
            birthplace: birthplaceInput.value.trim() || 'Unknown birthplace',
            offset: parsed.offsetHours,
            dateLabel
        });
    });
});
