module.exports = {
    PACKET_START: '$',
    PACKET_END: '#',

    HEADERS: {
        GPS: '$10',
        ALERT: '$11'
    },

    // $10 packet indexes after split by ','
    GPS_FIELDS: {
        HEADER: 0, // $10
        IMEI: 1,
        GPS_VALIDITY: 2, // A or V
        DATE: 3, // 050518
        TIME: 4, // 142656
        LATITUDE: 5, // 1720.5075
        LAT_DIR: 6, // N
        LONGITUDE: 7, // 07833.4035
        LON_DIR: 8, // E
        SPEED: 9,
        ODOMETER: 10,
        DIRECTION: 11,
        SATELLITES: 12,
        GSM_SIGNAL: 13,
        MAIN_BATT_STATUS: 14, // 1 = ON
        IGNITION: 15, // 1 = ON
        DI2: 16,
        DI3: 17,
        ENGINE_STATUS: 18,
        ANALOG_INPUT: 19, // 01.5820
        FUEL_LEVEL: 20, // 117.52
        MAIN_VOLTAGE: 21, // 14.61
        PACKET_TYPE: 22, // L or H
        FOOTER: 23 // #
    },

    ALERT_TYPES: {
        'IGNITION ON': 'IGNITION_ON',
        'IGNITION OFF': 'IGNITION_OFF',
        'MAIN BATTERY CONNECTED': 'MAIN_BATT_ON',
        'MAIN BATTERY DISCONNECTED': 'MAIN_BATT_OFF',
        'BATTERY LOW': 'INT_BATT_LOW',
        'VTS BOX CLOSE': 'BOX_CLOSE',
        'VTS BOX OPEN': 'BOX_OPEN'
    }
};