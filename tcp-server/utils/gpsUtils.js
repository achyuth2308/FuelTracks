function ddmToDecimal(ddm, direction) {
    if (!ddm || !direction) return null;
    const ddmStr = ddm.toString();
    const dotIndex = ddmStr.indexOf('.');
    if (dotIndex < 2) return null;

    const degrees = parseInt(ddmStr.substring(0, dotIndex - 2), 10);
    const minutes = parseFloat(ddmStr.substring(dotIndex - 2));
    let decimal = degrees + minutes / 60;

    if (direction === 'S' || direction === 'W') decimal *= -1;
    return parseFloat(decimal.toFixed(6));
}

function parseBSTPLDate(dateStr, timeStr) {
    // 050518, 142656 -> 2018-05-05T14:26:56Z
    if (!dateStr || dateStr.length !== 6 || !timeStr || timeStr.length !== 6) return null;
    const day = dateStr.substring(0, 2);
    const month = dateStr.substring(2, 4);
    const year = `20${dateStr.substring(4, 6)}`;
    const hour = timeStr.substring(0, 2);
    const min = timeStr.substring(2, 4);
    const sec = timeStr.substring(4, 6);
    return new Date(`${year}-${month}-${day}T${hour}:${min}:${sec}Z`);
}

module.exports = { ddmToDecimal, parseBSTPLDate };