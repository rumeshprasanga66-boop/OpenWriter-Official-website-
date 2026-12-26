import { fA as i18n, fZ as localeFromRequest, aN as Actor, aU as Database, b4 as LiteTable, be as SubscriptionTable, bk as UserTable, aQ as BillingTable, bl as WorkspaceTable, a$ as KeyTable, ff as eq, ex as and, gQ as sql, fL as isNull, bb as Resource, aR as BlackData, bd as Subscription, b3 as LiteData, eG as centsToMicroCents, bi as UsageTable, aZ as Identifier, fr as getWeekBounds, fp as getMonthlyBounds, aP as Billing, gh as or$1, f$ as lt, fC as inArray, g3 as mysqlTable, h7 as timestamps, fE as int, hB as varchar, gs as primaryKey, eC as bigint } from "./entry-server.mjs";
import { Z as ZenData, a as ModelTable } from "./model-C7w6Gsju.mjs";
import { P as ProviderTable } from "./provider.sql-mH1aqrDS.mjs";
import { W as Workspace } from "./workspace-ugMCZSWg.mjs";
import { c as countryFromRequest, i as isModelCountryRestricted } from "./request-country-JomdNP5v.mjs";
function __values(o) {
  var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
  if (m) return m.call(o);
  if (o && typeof o.length === "number") return {
    next: function() {
      if (o && i >= o.length) o = void 0;
      return { value: o && o[i++], done: !o };
    }
  };
  throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
  var e = new Error(message);
  return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};
function uint32ArrayFrom(a_lookUpTable2) {
  if (!Uint32Array.from) {
    var return_array = new Uint32Array(a_lookUpTable2.length);
    var a_index = 0;
    while (a_index < a_lookUpTable2.length) {
      return_array[a_index] = a_lookUpTable2[a_index];
      a_index += 1;
    }
    return return_array;
  }
  return Uint32Array.from(a_lookUpTable2);
}
var Crc32 = (
  /** @class */
  (function() {
    function Crc322() {
      this.checksum = 4294967295;
    }
    Crc322.prototype.update = function(data) {
      var e_1, _a;
      try {
        for (var data_1 = __values(data), data_1_1 = data_1.next(); !data_1_1.done; data_1_1 = data_1.next()) {
          var byte = data_1_1.value;
          this.checksum = this.checksum >>> 8 ^ lookupTable[(this.checksum ^ byte) & 255];
        }
      } catch (e_1_1) {
        e_1 = {
          error: e_1_1
        };
      } finally {
        try {
          if (data_1_1 && !data_1_1.done && (_a = data_1.return)) _a.call(data_1);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
      return this;
    };
    Crc322.prototype.digest = function() {
      return (this.checksum ^ 4294967295) >>> 0;
    };
    return Crc322;
  })()
);
var a_lookUpTable = [0, 1996959894, 3993919788, 2567524794, 124634137, 1886057615, 3915621685, 2657392035, 249268274, 2044508324, 3772115230, 2547177864, 162941995, 2125561021, 3887607047, 2428444049, 498536548, 1789927666, 4089016648, 2227061214, 450548861, 1843258603, 4107580753, 2211677639, 325883990, 1684777152, 4251122042, 2321926636, 335633487, 1661365465, 4195302755, 2366115317, 997073096, 1281953886, 3579855332, 2724688242, 1006888145, 1258607687, 3524101629, 2768942443, 901097722, 1119000684, 3686517206, 2898065728, 853044451, 1172266101, 3705015759, 2882616665, 651767980, 1373503546, 3369554304, 3218104598, 565507253, 1454621731, 3485111705, 3099436303, 671266974, 1594198024, 3322730930, 2970347812, 795835527, 1483230225, 3244367275, 3060149565, 1994146192, 31158534, 2563907772, 4023717930, 1907459465, 112637215, 2680153253, 3904427059, 2013776290, 251722036, 2517215374, 3775830040, 2137656763, 141376813, 2439277719, 3865271297, 1802195444, 476864866, 2238001368, 4066508878, 1812370925, 453092731, 2181625025, 4111451223, 1706088902, 314042704, 2344532202, 4240017532, 1658658271, 366619977, 2362670323, 4224994405, 1303535960, 984961486, 2747007092, 3569037538, 1256170817, 1037604311, 2765210733, 3554079995, 1131014506, 879679996, 2909243462, 3663771856, 1141124467, 855842277, 2852801631, 3708648649, 1342533948, 654459306, 3188396048, 3373015174, 1466479909, 544179635, 3110523913, 3462522015, 1591671054, 702138776, 2966460450, 3352799412, 1504918807, 783551873, 3082640443, 3233442989, 3988292384, 2596254646, 62317068, 1957810842, 3939845945, 2647816111, 81470997, 1943803523, 3814918930, 2489596804, 225274430, 2053790376, 3826175755, 2466906013, 167816743, 2097651377, 4027552580, 2265490386, 503444072, 1762050814, 4150417245, 2154129355, 426522225, 1852507879, 4275313526, 2312317920, 282753626, 1742555852, 4189708143, 2394877945, 397917763, 1622183637, 3604390888, 2714866558, 953729732, 1340076626, 3518719985, 2797360999, 1068828381, 1219638859, 3624741850, 2936675148, 906185462, 1090812512, 3747672003, 2825379669, 829329135, 1181335161, 3412177804, 3160834842, 628085408, 1382605366, 3423369109, 3138078467, 570562233, 1426400815, 3317316542, 2998733608, 733239954, 1555261956, 3268935591, 3050360625, 752459403, 1541320221, 2607071920, 3965973030, 1969922972, 40735498, 2617837225, 3943577151, 1913087877, 83908371, 2512341634, 3803740692, 2075208622, 213261112, 2463272603, 3855990285, 2094854071, 198958881, 2262029012, 4057260610, 1759359992, 534414190, 2176718541, 4139329115, 1873836001, 414664567, 2282248934, 4279200368, 1711684554, 285281116, 2405801727, 4167216745, 1634467795, 376229701, 2685067896, 3608007406, 1308918612, 956543938, 2808555105, 3495958263, 1231636301, 1047427035, 2932959818, 3654703836, 1088359270, 936918e3, 2847714899, 3736837829, 1202900863, 817233897, 3183342108, 3401237130, 1404277552, 615818150, 3134207493, 3453421203, 1423857449, 601450431, 3009837614, 3294710456, 1567103746, 711928724, 3020668471, 3272380065, 1510334235, 755167117];
var lookupTable = uint32ArrayFrom(a_lookUpTable);
const SHORT_TO_HEX = {};
const HEX_TO_SHORT = {};
for (let i = 0; i < 256; i++) {
  let encodedByte = i.toString(16).toLowerCase();
  if (encodedByte.length === 1) {
    encodedByte = `0${encodedByte}`;
  }
  SHORT_TO_HEX[i] = encodedByte;
  HEX_TO_SHORT[encodedByte] = i;
}
function fromHex(encoded) {
  if (encoded.length % 2 !== 0) {
    throw new Error("Hex encoded strings must have an even number length");
  }
  const out = new Uint8Array(encoded.length / 2);
  for (let i = 0; i < encoded.length; i += 2) {
    const encodedByte = encoded.slice(i, i + 2).toLowerCase();
    if (encodedByte in HEX_TO_SHORT) {
      out[i / 2] = HEX_TO_SHORT[encodedByte];
    } else {
      throw new Error(`Cannot decode unrecognized sequence ${encodedByte} as hexadecimal`);
    }
  }
  return out;
}
function toHex(bytes) {
  let out = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    out += SHORT_TO_HEX[bytes[i]];
  }
  return out;
}
const no = Symbol.for("node-only");
const fromArrayBuffer = no;
const fromString = no;
class Int64 {
  bytes;
  constructor(bytes) {
    this.bytes = bytes;
    if (bytes.byteLength !== 8) {
      throw new Error("Int64 buffers must be exactly 8 bytes");
    }
  }
  static fromNumber(number) {
    if (number > 9223372036854776e3 || number < -9223372036854776e3) {
      throw new Error(`${number} is too large (or, if negative, too small) to represent as an Int64`);
    }
    const bytes = new Uint8Array(8);
    for (let i = 7, remaining = Math.abs(Math.round(number)); i > -1 && remaining > 0; i--, remaining /= 256) {
      bytes[i] = remaining;
    }
    if (number < 0) {
      negate(bytes);
    }
    return new Int64(bytes);
  }
  valueOf() {
    const bytes = this.bytes.slice(0);
    const negative = bytes[0] & 128;
    if (negative) {
      negate(bytes);
    }
    return parseInt(toHex(bytes), 16) * (negative ? -1 : 1);
  }
  toString() {
    return String(this.valueOf());
  }
}
function negate(bytes) {
  for (let i = 0; i < 8; i++) {
    bytes[i] ^= 255;
  }
  for (let i = 7; i > -1; i--) {
    bytes[i]++;
    if (bytes[i] !== 0) break;
  }
}
class HeaderMarshaller {
  toUtf8;
  fromUtf8;
  constructor(toUtf82, fromUtf82) {
    this.toUtf8 = toUtf82;
    this.fromUtf8 = fromUtf82;
  }
  format(headers) {
    const chunks = [];
    for (const headerName of Object.keys(headers)) {
      const bytes = this.fromUtf8(headerName);
      chunks.push(Uint8Array.from([bytes.byteLength]), bytes, this.formatHeaderValue(headers[headerName]));
    }
    const out = new Uint8Array(chunks.reduce((carry, bytes) => carry + bytes.byteLength, 0));
    let position = 0;
    for (const chunk of chunks) {
      out.set(chunk, position);
      position += chunk.byteLength;
    }
    return out;
  }
  formatHeaderValue(header) {
    switch (header.type) {
      case "boolean":
        return Uint8Array.from([header.value ? 0 : 1]);
      case "byte":
        return Uint8Array.from([2, header.value]);
      case "short":
        const shortView = new DataView(new ArrayBuffer(3));
        shortView.setUint8(0, 3);
        shortView.setInt16(1, header.value, false);
        return new Uint8Array(shortView.buffer);
      case "integer":
        const intView = new DataView(new ArrayBuffer(5));
        intView.setUint8(0, 4);
        intView.setInt32(1, header.value, false);
        return new Uint8Array(intView.buffer);
      case "long":
        const longBytes = new Uint8Array(9);
        longBytes[0] = 5;
        longBytes.set(header.value.bytes, 1);
        return longBytes;
      case "binary":
        const binView = new DataView(new ArrayBuffer(3 + header.value.byteLength));
        binView.setUint8(0, 6);
        binView.setUint16(1, header.value.byteLength, false);
        const binBytes = new Uint8Array(binView.buffer);
        binBytes.set(header.value, 3);
        return binBytes;
      case "string":
        const utf8Bytes = this.fromUtf8(header.value);
        const strView = new DataView(new ArrayBuffer(3 + utf8Bytes.byteLength));
        strView.setUint8(0, 7);
        strView.setUint16(1, utf8Bytes.byteLength, false);
        const strBytes = new Uint8Array(strView.buffer);
        strBytes.set(utf8Bytes, 3);
        return strBytes;
      case "timestamp":
        const tsBytes = new Uint8Array(9);
        tsBytes[0] = 8;
        tsBytes.set(Int64.fromNumber(header.value.valueOf()).bytes, 1);
        return tsBytes;
      case "uuid":
        if (!UUID_PATTERN.test(header.value)) {
          throw new Error(`Invalid UUID received: ${header.value}`);
        }
        const uuidBytes = new Uint8Array(17);
        uuidBytes[0] = 9;
        uuidBytes.set(fromHex(header.value.replace(/\-/g, "")), 1);
        return uuidBytes;
    }
  }
  parse(headers) {
    const out = {};
    let position = 0;
    while (position < headers.byteLength) {
      const nameLength = headers.getUint8(position++);
      const name = this.toUtf8(new Uint8Array(headers.buffer, headers.byteOffset + position, nameLength));
      position += nameLength;
      switch (headers.getUint8(position++)) {
        case 0:
          out[name] = {
            type: BOOLEAN_TAG,
            value: true
          };
          break;
        case 1:
          out[name] = {
            type: BOOLEAN_TAG,
            value: false
          };
          break;
        case 2:
          out[name] = {
            type: BYTE_TAG,
            value: headers.getInt8(position++)
          };
          break;
        case 3:
          out[name] = {
            type: SHORT_TAG,
            value: headers.getInt16(position, false)
          };
          position += 2;
          break;
        case 4:
          out[name] = {
            type: INT_TAG,
            value: headers.getInt32(position, false)
          };
          position += 4;
          break;
        case 5:
          out[name] = {
            type: LONG_TAG,
            value: new Int64(new Uint8Array(headers.buffer, headers.byteOffset + position, 8))
          };
          position += 8;
          break;
        case 6:
          const binaryLength = headers.getUint16(position, false);
          position += 2;
          out[name] = {
            type: BINARY_TAG,
            value: new Uint8Array(headers.buffer, headers.byteOffset + position, binaryLength)
          };
          position += binaryLength;
          break;
        case 7:
          const stringLength = headers.getUint16(position, false);
          position += 2;
          out[name] = {
            type: STRING_TAG,
            value: this.toUtf8(new Uint8Array(headers.buffer, headers.byteOffset + position, stringLength))
          };
          position += stringLength;
          break;
        case 8:
          out[name] = {
            type: TIMESTAMP_TAG,
            value: new Date(new Int64(new Uint8Array(headers.buffer, headers.byteOffset + position, 8)).valueOf())
          };
          position += 8;
          break;
        case 9:
          const uuidBytes = new Uint8Array(headers.buffer, headers.byteOffset + position, 16);
          position += 16;
          out[name] = {
            type: UUID_TAG,
            value: `${toHex(uuidBytes.subarray(0, 4))}-${toHex(uuidBytes.subarray(4, 6))}-${toHex(uuidBytes.subarray(6, 8))}-${toHex(uuidBytes.subarray(8, 10))}-${toHex(uuidBytes.subarray(10))}`
          };
          break;
        default:
          throw new Error(`Unrecognized header type tag`);
      }
    }
    return out;
  }
}
var HEADER_VALUE_TYPE;
(function(HEADER_VALUE_TYPE2) {
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["boolTrue"] = 0] = "boolTrue";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["boolFalse"] = 1] = "boolFalse";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["byte"] = 2] = "byte";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["short"] = 3] = "short";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["integer"] = 4] = "integer";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["long"] = 5] = "long";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["byteArray"] = 6] = "byteArray";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["string"] = 7] = "string";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["timestamp"] = 8] = "timestamp";
  HEADER_VALUE_TYPE2[HEADER_VALUE_TYPE2["uuid"] = 9] = "uuid";
})(HEADER_VALUE_TYPE || (HEADER_VALUE_TYPE = {}));
const BOOLEAN_TAG = "boolean";
const BYTE_TAG = "byte";
const SHORT_TAG = "short";
const INT_TAG = "integer";
const LONG_TAG = "long";
const BINARY_TAG = "binary";
const STRING_TAG = "string";
const TIMESTAMP_TAG = "timestamp";
const UUID_TAG = "uuid";
const UUID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;
const PRELUDE_MEMBER_LENGTH = 4;
const PRELUDE_LENGTH = PRELUDE_MEMBER_LENGTH * 2;
const CHECKSUM_LENGTH = 4;
const MINIMUM_MESSAGE_LENGTH = PRELUDE_LENGTH + CHECKSUM_LENGTH * 2;
function splitMessage({
  byteLength,
  byteOffset,
  buffer
}) {
  if (byteLength < MINIMUM_MESSAGE_LENGTH) {
    throw new Error("Provided message too short to accommodate event stream message overhead");
  }
  const view = new DataView(buffer, byteOffset, byteLength);
  const messageLength = view.getUint32(0, false);
  if (byteLength !== messageLength) {
    throw new Error("Reported message length does not match received message length");
  }
  const headerLength = view.getUint32(PRELUDE_MEMBER_LENGTH, false);
  const expectedPreludeChecksum = view.getUint32(PRELUDE_LENGTH, false);
  const expectedMessageChecksum = view.getUint32(byteLength - CHECKSUM_LENGTH, false);
  const checksummer = new Crc32().update(new Uint8Array(buffer, byteOffset, PRELUDE_LENGTH));
  if (expectedPreludeChecksum !== checksummer.digest()) {
    throw new Error(`The prelude checksum specified in the message (${expectedPreludeChecksum}) does not match the calculated CRC32 checksum (${checksummer.digest()})`);
  }
  checksummer.update(new Uint8Array(buffer, byteOffset + PRELUDE_LENGTH, byteLength - (PRELUDE_LENGTH + CHECKSUM_LENGTH)));
  if (expectedMessageChecksum !== checksummer.digest()) {
    throw new Error(`The message checksum (${checksummer.digest()}) did not match the expected value of ${expectedMessageChecksum}`);
  }
  return {
    headers: new DataView(buffer, byteOffset + PRELUDE_LENGTH + CHECKSUM_LENGTH, headerLength),
    body: new Uint8Array(buffer, byteOffset + PRELUDE_LENGTH + CHECKSUM_LENGTH + headerLength, messageLength - headerLength - (PRELUDE_LENGTH + CHECKSUM_LENGTH + CHECKSUM_LENGTH))
  };
}
class EventStreamCodec {
  headerMarshaller;
  messageBuffer;
  isEndOfStream;
  constructor(toUtf82, fromUtf82) {
    this.headerMarshaller = new HeaderMarshaller(toUtf82, fromUtf82);
    this.messageBuffer = [];
    this.isEndOfStream = false;
  }
  feed(message) {
    this.messageBuffer.push(this.decode(message));
  }
  endOfStream() {
    this.isEndOfStream = true;
  }
  getMessage() {
    const message = this.messageBuffer.pop();
    const isEndOfStream = this.isEndOfStream;
    return {
      getMessage() {
        return message;
      },
      isEndOfStream() {
        return isEndOfStream;
      }
    };
  }
  getAvailableMessages() {
    const messages = this.messageBuffer;
    this.messageBuffer = [];
    const isEndOfStream = this.isEndOfStream;
    return {
      getMessages() {
        return messages;
      },
      isEndOfStream() {
        return isEndOfStream;
      }
    };
  }
  encode({
    headers: rawHeaders,
    body
  }) {
    const headers = this.headerMarshaller.format(rawHeaders);
    const length = headers.byteLength + body.byteLength + 16;
    const out = new Uint8Array(length);
    const view = new DataView(out.buffer, out.byteOffset, out.byteLength);
    const checksum = new Crc32();
    view.setUint32(0, length, false);
    view.setUint32(4, headers.byteLength, false);
    view.setUint32(8, checksum.update(out.subarray(0, 8)).digest(), false);
    out.set(headers, 12);
    out.set(body, headers.byteLength + 12);
    view.setUint32(length - 4, checksum.update(out.subarray(8, length - 4)).digest(), false);
    return out;
  }
  decode(message) {
    const {
      headers,
      body
    } = splitMessage(message);
    return {
      headers: this.headerMarshaller.parse(headers),
      body
    };
  }
  formatHeaders(rawHeaders) {
    return this.headerMarshaller.format(rawHeaders);
  }
}
const fromUtf8 = (input) => {
  const buf = fromString(input, "utf8");
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength / Uint8Array.BYTES_PER_ELEMENT);
};
const toUtf8 = (input) => {
  if (typeof input === "string") {
    return input;
  }
  if (typeof input !== "object" || typeof input.byteOffset !== "number" || typeof input.byteLength !== "number") {
    throw new Error("@smithy/util-utf8: toUtf8 encoder function only accepts string | Uint8Array.");
  }
  return fromArrayBuffer(input.buffer, input.byteOffset, input.byteLength).toString("utf8");
};
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
const _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
const _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
const _supportedEntryTypes = [
  "event",
  "mark",
  "measure",
  "resource"
];
class _PerformanceEntry {
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
}
class _PerformanceMark extends _PerformanceEntry {
  entryType = "mark";
}
class _PerformanceMeasure extends _PerformanceEntry {
  entryType = "measure";
}
class _PerformanceResourceTiming extends _PerformanceEntry {
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
}
class _PerformanceObserver {
  __unenv__ = true;
  static supportedEntryTypes = _supportedEntryTypes;
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.observe");
  }
}
class _PerformanceObserverEntryList {
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
}
class _Performance {
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new _PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new _PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  toJSON() {
    return this;
  }
  addEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.dispatchEvent");
  }
}
const PerformanceEntry = globalThis.PerformanceEntry || _PerformanceEntry;
const PerformanceMark = globalThis.PerformanceMark || _PerformanceMark;
const PerformanceMeasure = globalThis.PerformanceMeasure || _PerformanceMeasure;
const PerformanceResourceTiming = globalThis.PerformanceResourceTiming || _PerformanceResourceTiming;
const PerformanceObserver = globalThis.PerformanceObserver || _PerformanceObserver;
const Performance = globalThis.Performance || _Performance;
const PerformanceObserverEntryList = globalThis.PerformanceObserverEntryList || _PerformanceObserverEntryList;
const performance$1 = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new _Performance();
globalThis.performance ||= performance$1;
globalThis.Performance ||= Performance;
globalThis.PerformanceEntry ||= PerformanceEntry;
globalThis.PerformanceMark ||= PerformanceMark;
globalThis.PerformanceMeasure ||= PerformanceMeasure;
globalThis.PerformanceObserver ||= PerformanceObserver;
globalThis.PerformanceObserverEntryList ||= PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming ||= PerformanceResourceTiming;
const performance = globalThis.performance;
const webCrypto = globalThis.crypto;
const subtle = webCrypto.subtle;
var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var error_exports = {};
__export(error_exports, {
  UpstashError: () => UpstashError,
  UpstashJSONParseError: () => UpstashJSONParseError,
  UrlError: () => UrlError
});
var UpstashError = class extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "UpstashError";
  }
};
var UrlError = class extends Error {
  constructor(url) {
    super(
      `Upstash Redis client was passed an invalid URL. You should pass a URL starting with https. Received: "${url}". `
    );
    this.name = "UrlError";
  }
};
var UpstashJSONParseError = class extends UpstashError {
  constructor(body, options) {
    const truncatedBody = body.length > 200 ? body.slice(0, 200) + "..." : body;
    super(`Unable to parse response body: ${truncatedBody}`, options);
    this.name = "UpstashJSONParseError";
  }
};
function parseRecursive(obj) {
  const parsed = Array.isArray(obj) ? obj.map((o) => {
    try {
      return parseRecursive(o);
    } catch {
      return o;
    }
  }) : JSON.parse(obj);
  if (typeof parsed === "number" && parsed.toString() !== obj) {
    return obj;
  }
  return parsed;
}
function parseResponse(result) {
  try {
    return parseRecursive(result);
  } catch {
    return result;
  }
}
function deserializeScanResponse(result) {
  return [result[0], ...parseResponse(result.slice(1))];
}
function deserializeScanWithTypesResponse(result) {
  const [cursor, keys] = result;
  const parsedKeys = [];
  for (let i = 0; i < keys.length; i += 2) {
    parsedKeys.push({ key: keys[i], type: keys[i + 1] });
  }
  return [cursor, parsedKeys];
}
function mergeHeaders(...headers) {
  const merged = {};
  for (const header of headers) {
    if (!header) continue;
    for (const [key, value] of Object.entries(header)) {
      if (value !== void 0 && value !== null) {
        merged[key] = value;
      }
    }
  }
  return merged;
}
function kvArrayToObject(v) {
  if (typeof v === "object" && v !== null && !Array.isArray(v)) return v;
  if (!Array.isArray(v)) return {};
  const obj = {};
  for (let i = 0; i < v.length; i += 2) {
    if (typeof v[i] === "string") obj[v[i]] = v[i + 1];
  }
  return obj;
}
var MAX_BUFFER_SIZE = 1024 * 1024;
var HttpClient = class {
  baseUrl;
  headers;
  options;
  readYourWrites;
  upstashSyncToken = "";
  hasCredentials;
  retry;
  constructor(config) {
    this.options = {
      backend: config.options?.backend,
      agent: config.agent,
      responseEncoding: config.responseEncoding ?? "base64",
      // default to base64
      cache: config.cache,
      signal: config.signal,
      keepAlive: config.keepAlive ?? true
    };
    this.upstashSyncToken = "";
    this.readYourWrites = config.readYourWrites ?? true;
    this.baseUrl = (config.baseUrl || "").replace(/\/$/, "");
    const urlRegex = /^https?:\/\/[^\s#$./?].\S*$/;
    if (this.baseUrl && !urlRegex.test(this.baseUrl)) {
      throw new UrlError(this.baseUrl);
    }
    this.headers = {
      "Content-Type": "application/json",
      ...config.headers
    };
    this.hasCredentials = Boolean(this.baseUrl && this.headers.authorization.split(" ")[1]);
    if (this.options.responseEncoding === "base64") {
      this.headers["Upstash-Encoding"] = "base64";
    }
    this.retry = typeof config.retry === "boolean" && !config.retry ? {
      attempts: 1,
      backoff: () => 0
    } : {
      attempts: config.retry?.retries ?? 5,
      backoff: config.retry?.backoff ?? ((retryCount) => Math.exp(retryCount) * 50)
    };
  }
  mergeTelemetry(telemetry) {
    this.headers = merge(this.headers, "Upstash-Telemetry-Runtime", telemetry.runtime);
    this.headers = merge(this.headers, "Upstash-Telemetry-Platform", telemetry.platform);
    this.headers = merge(this.headers, "Upstash-Telemetry-Sdk", telemetry.sdk);
  }
  async request(req) {
    const requestHeaders = mergeHeaders(this.headers, req.headers ?? {});
    const requestUrl = [this.baseUrl, ...req.path ?? []].join("/");
    const isEventStream = requestHeaders.Accept === "text/event-stream";
    const signal = req.signal ?? this.options.signal;
    const isSignalFunction = typeof signal === "function";
    const requestOptions = {
      cache: this.options.cache,
      method: "POST",
      headers: requestHeaders,
      body: JSON.stringify(req.body),
      keepalive: this.options.keepAlive,
      agent: this.options.agent,
      signal: isSignalFunction ? signal() : signal,
      /**
       * Fastly specific
       */
      backend: this.options.backend
    };
    if (!this.hasCredentials) {
      console.warn(
        "[Upstash Redis] Redis client was initialized without url or token. Failed to execute command."
      );
    }
    if (this.readYourWrites) {
      const newHeader = this.upstashSyncToken;
      this.headers["upstash-sync-token"] = newHeader;
    }
    let res = null;
    let error = null;
    for (let i = 0; i <= this.retry.attempts; i++) {
      try {
        res = await fetch(requestUrl, requestOptions);
        break;
      } catch (error_) {
        if (requestOptions.signal?.aborted && isSignalFunction) {
          throw error_;
        } else if (requestOptions.signal?.aborted) {
          const myBlob = new Blob([
            JSON.stringify({ result: requestOptions.signal.reason ?? "Aborted" })
          ]);
          const myOptions = {
            status: 200,
            statusText: requestOptions.signal.reason ?? "Aborted"
          };
          res = new Response(myBlob, myOptions);
          break;
        }
        error = error_;
        if (i < this.retry.attempts) {
          await new Promise((r) => setTimeout(r, this.retry.backoff(i)));
        }
      }
    }
    if (!res) {
      throw error ?? new Error("Exhausted all retries");
    }
    if (!res.ok) {
      let body2;
      const rawBody2 = await res.text();
      try {
        body2 = JSON.parse(rawBody2);
      } catch (error2) {
        throw new UpstashJSONParseError(rawBody2, { cause: error2 });
      }
      throw new UpstashError(`${body2.error}, command was: ${JSON.stringify(req.body)}`);
    }
    if (this.readYourWrites) {
      const headers = res.headers;
      this.upstashSyncToken = headers.get("upstash-sync-token") ?? "";
    }
    if (isEventStream && req && req.onMessage && res.body) {
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      (async () => {
        try {
          let buffer = "";
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";
            if (buffer.length > MAX_BUFFER_SIZE) {
              throw new Error("Buffer size exceeded (1MB)");
            }
            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const data = line.slice(6);
                req.onMessage?.(data);
              }
            }
          }
        } catch (error2) {
          if (error2 instanceof Error && error2.name === "AbortError") ;
          else {
            console.error("Stream reading error:", error2);
          }
        } finally {
          try {
            await reader.cancel();
          } catch {
          }
        }
      })();
      return { result: 1 };
    }
    let body;
    const rawBody = await res.text();
    try {
      body = JSON.parse(rawBody);
    } catch (error2) {
      throw new UpstashJSONParseError(rawBody, { cause: error2 });
    }
    if (this.readYourWrites) {
      const headers = res.headers;
      this.upstashSyncToken = headers.get("upstash-sync-token") ?? "";
    }
    if (this.options.responseEncoding === "base64") {
      if (Array.isArray(body)) {
        return body.map(({ result: result2, error: error2 }) => ({
          result: decode(result2),
          error: error2
        }));
      }
      const result = decode(body.result);
      return { result, error: body.error };
    }
    return body;
  }
};
function base64decode(b64) {
  let dec = "";
  try {
    const binString = atob(b64);
    const size = binString.length;
    const bytes = new Uint8Array(size);
    for (let i = 0; i < size; i++) {
      bytes[i] = binString.charCodeAt(i);
    }
    dec = new TextDecoder().decode(bytes);
  } catch {
    dec = b64;
  }
  return dec;
}
function decode(raw) {
  let result = void 0;
  switch (typeof raw) {
    case "undefined": {
      return raw;
    }
    case "number": {
      result = raw;
      break;
    }
    case "object": {
      if (Array.isArray(raw)) {
        result = raw.map(
          (v) => typeof v === "string" ? base64decode(v) : Array.isArray(v) ? v.map((element) => decode(element)) : v
        );
      } else {
        result = null;
      }
      break;
    }
    case "string": {
      result = raw === "OK" ? "OK" : base64decode(raw);
      break;
    }
  }
  return result;
}
function merge(obj, key, value) {
  if (!value) {
    return obj;
  }
  obj[key] = obj[key] ? [obj[key], value].join(",") : value;
  return obj;
}
var defaultSerializer = (c) => {
  switch (typeof c) {
    case "string":
    case "number":
    case "boolean": {
      return c;
    }
    default: {
      return JSON.stringify(c);
    }
  }
};
var Command = class {
  command;
  serialize;
  deserialize;
  headers;
  path;
  onMessage;
  isStreaming;
  signal;
  /**
   * Create a new command instance.
   *
   * You can define a custom `deserialize` function. By default we try to deserialize as json.
   */
  constructor(command, opts) {
    this.serialize = defaultSerializer;
    this.deserialize = opts?.automaticDeserialization === void 0 || opts.automaticDeserialization ? opts?.deserialize ?? parseResponse : (x) => x;
    this.command = command.map((c) => this.serialize(c));
    this.headers = opts?.headers;
    this.path = opts?.path;
    this.onMessage = opts?.streamOptions?.onMessage;
    this.isStreaming = opts?.streamOptions?.isStreaming ?? false;
    this.signal = opts?.streamOptions?.signal;
    if (opts?.latencyLogging) {
      const originalExec = this.exec.bind(this);
      this.exec = async (client) => {
        const start = performance.now();
        const result = await originalExec(client);
        const end = performance.now();
        const loggerResult = (end - start).toFixed(2);
        console.log(
          `Latency for \x1B[38;2;19;185;39m${this.command[0].toString().toUpperCase()}\x1B[0m: \x1B[38;2;0;255;255m${loggerResult} ms\x1B[0m`
        );
        return result;
      };
    }
  }
  /**
   * Execute the command using a client.
   */
  async exec(client) {
    const { result, error } = await client.request({
      body: this.command,
      path: this.path,
      upstashSyncToken: client.upstashSyncToken,
      headers: this.headers,
      onMessage: this.onMessage,
      isStreaming: this.isStreaming,
      signal: this.signal
    });
    if (error) {
      throw new UpstashError(error);
    }
    if (result === void 0) {
      throw new TypeError("Request did not return a result");
    }
    return this.deserialize(result);
  }
};
var ExecCommand = class extends Command {
  constructor(cmd, opts) {
    const normalizedCmd = cmd.map((arg) => typeof arg === "string" ? arg : String(arg));
    super(normalizedCmd, opts);
  }
};
var FIELD_TYPES = [
  "TEXT",
  "U64",
  "I64",
  "F64",
  "BOOL",
  "DATE",
  "KEYWORD",
  "FACET"
];
function isFieldType(value) {
  return typeof value === "string" && FIELD_TYPES.includes(value);
}
function isDetailedField(value) {
  return typeof value === "object" && value !== null && "type" in value && isFieldType(value.type);
}
function isNestedSchema(value) {
  return typeof value === "object" && value !== null && !isDetailedField(value);
}
function flattenSchema(schema, pathPrefix = []) {
  const fields = [];
  for (const [key, value] of Object.entries(schema)) {
    const currentPath = [...pathPrefix, key];
    const pathString = currentPath.join(".");
    if (isFieldType(value)) {
      fields.push({
        path: pathString,
        type: value
      });
    } else if (isDetailedField(value)) {
      fields.push({
        path: pathString,
        type: value.type,
        fast: "fast" in value ? value.fast : void 0,
        noTokenize: "noTokenize" in value ? value.noTokenize : void 0,
        noStem: "noStem" in value ? value.noStem : void 0,
        from: "from" in value ? value.from : void 0
      });
    } else if (isNestedSchema(value)) {
      const nestedFields = flattenSchema(value, currentPath);
      fields.push(...nestedFields);
    }
  }
  return fields;
}
function deserializeQueryResponse(rawResponse) {
  return rawResponse.map((itemRaw) => {
    const raw = itemRaw;
    const key = raw[0];
    const score = Number(raw[1]);
    const rawFields = raw[2];
    if (rawFields === void 0) {
      return { key, score };
    }
    if (!Array.isArray(rawFields) || rawFields.length === 0) {
      return { key, score, data: {} };
    }
    let data = {};
    for (const fieldRaw of rawFields) {
      const key2 = fieldRaw[0];
      const value = fieldRaw[1];
      const pathParts = key2.split(".");
      if (pathParts.length === 1) {
        data[key2] = value;
      } else {
        let currentObj = data;
        for (let i = 0; i < pathParts.length - 1; i++) {
          const pathPart = pathParts[i];
          if (!(pathPart in currentObj)) {
            currentObj[pathPart] = {};
          }
          currentObj = currentObj[pathPart];
        }
        currentObj[pathParts.at(-1)] = value;
      }
    }
    if ("$" in data) {
      data = data["$"];
    }
    return { key, score, data };
  });
}
function deserializeDescribeResponse(rawResponse) {
  const description = {};
  for (let i = 0; i < rawResponse.length; i += 2) {
    const descriptor = rawResponse[i];
    switch (descriptor) {
      case "name": {
        description["name"] = rawResponse[i + 1];
        break;
      }
      case "type": {
        description["dataType"] = rawResponse[i + 1].toLowerCase();
        break;
      }
      case "prefixes": {
        description["prefixes"] = rawResponse[i + 1];
        break;
      }
      case "language": {
        description["language"] = rawResponse[i + 1];
        break;
      }
      case "schema": {
        const schema = {};
        for (const fieldDescription of rawResponse[i + 1]) {
          const fieldName = fieldDescription[0];
          const fieldInfo = { type: fieldDescription[1] };
          if (fieldDescription.length > 2) {
            for (let j = 2; j < fieldDescription.length; j++) {
              const fieldOption = fieldDescription[j];
              switch (fieldOption) {
                case "NOSTEM": {
                  fieldInfo.noStem = true;
                  break;
                }
                case "NOTOKENIZE": {
                  fieldInfo.noTokenize = true;
                  break;
                }
                case "FAST": {
                  fieldInfo.fast = true;
                  break;
                }
                case "FROM": {
                  fieldInfo.from = fieldDescription[++j];
                  break;
                }
              }
            }
          }
          schema[fieldName] = fieldInfo;
        }
        description["schema"] = schema;
        break;
      }
    }
  }
  return description;
}
function parseCountResponse(rawResponse) {
  return typeof rawResponse === "number" ? rawResponse : Number.parseInt(rawResponse, 10);
}
function deserializeAggregateResponse(rawResponse) {
  return parseAggregationArray(rawResponse);
}
function parseAggregationArray(arr) {
  const result = {};
  for (let i = 0; i < arr.length; i += 2) {
    const key = arr[i];
    const value = arr[i + 1];
    if (Array.isArray(value)) {
      if (value.length > 0 && typeof value[0] === "string") {
        result[key] = value[0] === "buckets" ? parseBucketsValue(value) : parseStatsValue(value);
      } else {
        result[key] = parseAggregationArray(value);
      }
    } else {
      result[key] = value;
    }
  }
  return result;
}
function coerceNumericString(value) {
  if (typeof value === "string" && value !== "" && !Number.isNaN(Number(value))) {
    return Number(value);
  }
  return value;
}
function parseStatsValue(arr) {
  const result = {};
  for (let i = 0; i < arr.length; i += 2) {
    const key = arr[i];
    const value = arr[i + 1];
    if (Array.isArray(value) && value.length > 0) {
      if (typeof value[0] === "string") {
        result[key] = parseStatsValue(value);
      } else if (Array.isArray(value[0]) && typeof value[0][0] === "string") {
        result[key] = value.map((item) => parseStatsValue(item));
      } else {
        result[key] = value;
      }
    } else {
      result[key] = coerceNumericString(value);
    }
  }
  return result;
}
function parseBucketsValue(arr) {
  if (arr[0] === "buckets" && Array.isArray(arr[1])) {
    const result = {
      buckets: arr[1].map((bucket) => {
        const bucketObj = {};
        for (let i = 0; i < bucket.length; i += 2) {
          const key = bucket[i];
          const value = bucket[i + 1];
          bucketObj[key] = Array.isArray(value) && value.length > 0 && typeof value[0] === "string" ? parseStatsValue(value) : value;
        }
        return bucketObj;
      })
    };
    for (let i = 2; i < arr.length; i += 2) {
      result[arr[i]] = arr[i + 1];
    }
    return result;
  }
  return arr;
}
function buildQueryCommand(redisCommand, name, options) {
  const query = JSON.stringify(options?.filter ?? {});
  const command = [redisCommand, name, query];
  if (options?.limit !== void 0) {
    command.push("LIMIT", options.limit.toString());
  }
  if (options?.offset !== void 0) {
    command.push("OFFSET", options.offset.toString());
  }
  if (options?.select && Object.keys(options.select).length === 0) {
    command.push("NOCONTENT");
  }
  if (options) {
    if ("orderBy" in options && options.orderBy) {
      command.push("ORDERBY");
      for (const [field, direction] of Object.entries(options.orderBy)) {
        command.push(field, direction);
      }
    } else if ("scoreFunc" in options && options.scoreFunc) {
      command.push("SCOREFUNC", ...buildScoreFunc(options.scoreFunc));
    }
  }
  if (options?.highlight) {
    command.push(
      "HIGHLIGHT",
      "FIELDS",
      options.highlight.fields.length.toString(),
      ...options.highlight.fields
    );
    if (options.highlight.preTag && options.highlight.postTag) {
      command.push("TAGS", options.highlight.preTag, options.highlight.postTag);
    }
  }
  if (options?.select && Object.keys(options.select).length > 0) {
    command.push(
      "SELECT",
      Object.keys(options.select).length.toString(),
      ...Object.keys(options.select)
    );
  }
  return command;
}
function buildScoreFunc(scoreBy) {
  const result = [];
  if (typeof scoreBy === "string") {
    result.push("FIELDVALUE", scoreBy);
  } else if ("fields" in scoreBy) {
    if (scoreBy.combineMode) {
      result.push("COMBINEMODE", scoreBy.combineMode.toUpperCase());
    }
    if (scoreBy.scoreMode) {
      result.push("SCOREMODE", scoreBy.scoreMode.toUpperCase());
    }
    for (const field of scoreBy.fields) {
      result.push(...buildScoreFuncField(field));
    }
  } else {
    result.push(...buildScoreFuncField(scoreBy));
  }
  return result;
}
function buildScoreFuncField(field) {
  const result = [];
  if (typeof field === "string") {
    result.push("FIELDVALUE", field);
  } else {
    if (field.scoreMode) {
      result.push("SCOREMODE", field.scoreMode.toUpperCase());
    }
    result.push("FIELDVALUE", field.field);
    if (field.modifier) {
      result.push("MODIFIER", field.modifier.toUpperCase());
    }
    if (field.factor !== void 0) {
      result.push("FACTOR", field.factor.toString());
    }
    if (field.missing !== void 0) {
      result.push("MISSING", field.missing.toString());
    }
  }
  return result;
}
function buildCreateIndexCommand(params) {
  const { name, schema, dataType, prefix, language, skipInitialScan, existsOk } = params;
  const prefixArray = Array.isArray(prefix) ? prefix : [prefix];
  const payload = [
    name,
    ...skipInitialScan ? ["SKIPINITIALSCAN"] : [],
    ...existsOk ? ["EXISTSOK"] : [],
    "ON",
    dataType.toUpperCase(),
    "PREFIX",
    prefixArray.length.toString(),
    ...prefixArray,
    ...language ? ["LANGUAGE", language] : [],
    "SCHEMA"
  ];
  const fields = flattenSchema(schema);
  for (const field of fields) {
    payload.push(field.path, field.type);
    if (field.fast) {
      payload.push("FAST");
    }
    if (field.noTokenize) {
      payload.push("NOTOKENIZE");
    }
    if (field.noStem) {
      payload.push("NOSTEM");
    }
    if (field.from) {
      payload.push("FROM", field.from);
    }
  }
  return ["SEARCH.CREATE", ...payload];
}
function buildAggregateCommand(name, options) {
  const query = JSON.stringify(options?.filter ?? {});
  const aggregations = JSON.stringify(options.aggregations);
  return ["SEARCH.AGGREGATE", name, query, aggregations];
}
var SearchIndex = class {
  name;
  schema;
  client;
  constructor({ name, schema, client }) {
    this.name = name;
    this.schema = schema;
    this.client = client;
  }
  async waitIndexing() {
    const command = ["SEARCH.WAITINDEXING", this.name];
    return await new ExecCommand(command).exec(this.client);
  }
  async describe() {
    const command = ["SEARCH.DESCRIBE", this.name];
    const rawResult = await new ExecCommand(command).exec(
      this.client
    );
    if (!rawResult) return null;
    return deserializeDescribeResponse(rawResult);
  }
  async query(options) {
    const command = buildQueryCommand("SEARCH.QUERY", this.name, options);
    const rawResult = await new ExecCommand(command).exec(
      this.client
    );
    if (!rawResult) return rawResult;
    return deserializeQueryResponse(rawResult);
  }
  async aggregate(options) {
    const command = buildAggregateCommand(this.name, options);
    const rawResult = await new ExecCommand(
      command
    ).exec(this.client);
    return deserializeAggregateResponse(rawResult);
  }
  async count({ filter }) {
    const command = buildQueryCommand("SEARCH.COUNT", this.name, { filter });
    const rawResult = await new ExecCommand(command).exec(
      this.client
    );
    return { count: parseCountResponse(rawResult) };
  }
  async drop() {
    const command = ["SEARCH.DROP", this.name];
    const result = await new ExecCommand(command).exec(this.client);
    return result;
  }
  async addAlias({ alias }) {
    const command = ["SEARCH.ALIASADD", alias, this.name];
    const result = await new ExecCommand(command).exec(this.client);
    return result;
  }
};
async function createIndex(client, params) {
  const { name, schema } = params;
  const createIndexCommand = buildCreateIndexCommand(params);
  await new ExecCommand(createIndexCommand).exec(client);
  return initIndex(client, { name, schema });
}
function initIndex(client, params) {
  const { name, schema } = params;
  return new SearchIndex({ name, schema, client });
}
async function listAliases(client) {
  const command = ["SEARCH.LISTALIASES"];
  const rawResult = await new ExecCommand(command).exec(client);
  if (rawResult === 0 || Array.isArray(rawResult) && rawResult.length === 0) {
    return {};
  }
  if (!Array.isArray(rawResult)) {
    return {};
  }
  const aliases = {};
  for (const pair of rawResult) {
    if (Array.isArray(pair) && pair.length === 2) {
      const [alias, index] = pair;
      aliases[alias] = index;
    }
  }
  return aliases;
}
async function addAlias(client, { indexName, alias }) {
  const command = ["SEARCH.ALIASADD", alias, indexName];
  const result = await new ExecCommand(command).exec(client);
  return result;
}
async function delAlias(client, { alias }) {
  const command = ["SEARCH.ALIASDEL", alias];
  const result = await new ExecCommand(command).exec(client);
  return result;
}
function deserialize(result) {
  if (result.length === 0) {
    return null;
  }
  const obj = {};
  for (let i = 0; i < result.length; i += 2) {
    const key = result[i];
    const value = result[i + 1];
    try {
      obj[key] = JSON.parse(value);
    } catch {
      obj[key] = value;
    }
  }
  return obj;
}
var HRandFieldCommand = class extends Command {
  constructor(cmd, opts) {
    const command = ["hrandfield", cmd[0]];
    if (typeof cmd[1] === "number") {
      command.push(cmd[1]);
    }
    if (cmd[2]) {
      command.push("WITHVALUES");
    }
    super(command, {
      // @ts-expect-error to silence compiler
      deserialize: cmd[2] ? (result) => deserialize(result) : opts?.deserialize,
      ...opts
    });
  }
};
var AppendCommand = class extends Command {
  constructor(cmd, opts) {
    super(["append", ...cmd], opts);
  }
};
var BitCountCommand = class extends Command {
  constructor([key, start, end], opts) {
    const command = ["bitcount", key];
    if (typeof start === "number") {
      command.push(start);
    }
    if (typeof end === "number") {
      command.push(end);
    }
    super(command, opts);
  }
};
var BitFieldCommand = class {
  constructor(args, client, opts, execOperation = (command) => command.exec(this.client)) {
    this.client = client;
    this.opts = opts;
    this.execOperation = execOperation;
    this.command = ["bitfield", ...args];
  }
  command;
  chain(...args) {
    this.command.push(...args);
    return this;
  }
  get(...args) {
    return this.chain("get", ...args);
  }
  set(...args) {
    return this.chain("set", ...args);
  }
  incrby(...args) {
    return this.chain("incrby", ...args);
  }
  overflow(overflow) {
    return this.chain("overflow", overflow);
  }
  exec() {
    const command = new Command(this.command, this.opts);
    return this.execOperation(command);
  }
};
var BitOpCommand = class extends Command {
  constructor(cmd, opts) {
    super(["bitop", ...cmd], opts);
  }
};
var BitPosCommand = class extends Command {
  constructor(cmd, opts) {
    super(["bitpos", ...cmd], opts);
  }
};
var ClientSetInfoCommand = class extends Command {
  constructor([attribute, value], opts) {
    super(["CLIENT", "SETINFO", attribute.toUpperCase(), value], opts);
  }
};
var CopyCommand = class extends Command {
  constructor([key, destinationKey, opts], commandOptions) {
    super(["COPY", key, destinationKey, ...opts?.replace ? ["REPLACE"] : []], {
      ...commandOptions,
      deserialize(result) {
        if (result > 0) {
          return "COPIED";
        }
        return "NOT_COPIED";
      }
    });
  }
};
var DBSizeCommand = class extends Command {
  constructor(opts) {
    super(["dbsize"], opts);
  }
};
var DecrCommand = class extends Command {
  constructor(cmd, opts) {
    super(["decr", ...cmd], opts);
  }
};
var DecrByCommand = class extends Command {
  constructor(cmd, opts) {
    super(["decrby", ...cmd], opts);
  }
};
var DelCommand = class extends Command {
  constructor(cmd, opts) {
    super(["del", ...cmd], opts);
  }
};
var EchoCommand = class extends Command {
  constructor(cmd, opts) {
    super(["echo", ...cmd], opts);
  }
};
var EvalROCommand = class extends Command {
  constructor([script, keys, args], opts) {
    super(["eval_ro", script, keys.length, ...keys, ...args ?? []], opts);
  }
};
var EvalCommand = class extends Command {
  constructor([script, keys, args], opts) {
    super(["eval", script, keys.length, ...keys, ...args ?? []], opts);
  }
};
var EvalshaROCommand = class extends Command {
  constructor([sha, keys, args], opts) {
    super(["evalsha_ro", sha, keys.length, ...keys, ...args ?? []], opts);
  }
};
var EvalshaCommand = class extends Command {
  constructor([sha, keys, args], opts) {
    super(["evalsha", sha, keys.length, ...keys, ...args ?? []], opts);
  }
};
var ExistsCommand = class extends Command {
  constructor(cmd, opts) {
    super(["exists", ...cmd], opts);
  }
};
var ExpireCommand = class extends Command {
  constructor(cmd, opts) {
    super(["expire", ...cmd.filter(Boolean)], opts);
  }
};
var ExpireAtCommand = class extends Command {
  constructor(cmd, opts) {
    super(["expireat", ...cmd], opts);
  }
};
var FCallCommand = class extends Command {
  constructor([functionName, keys, args], opts) {
    super(["fcall", functionName, ...keys ? [keys.length, ...keys] : [0], ...args ?? []], opts);
  }
};
var FCallRoCommand = class extends Command {
  constructor([functionName, keys, args], opts) {
    super(
      ["fcall_ro", functionName, ...keys ? [keys.length, ...keys] : [0], ...args ?? []],
      opts
    );
  }
};
var FlushAllCommand = class extends Command {
  constructor(args, opts) {
    const command = ["flushall"];
    if (args && args.length > 0 && args[0].async) {
      command.push("async");
    }
    super(command, opts);
  }
};
var FlushDBCommand = class extends Command {
  constructor([opts], cmdOpts) {
    const command = ["flushdb"];
    if (opts?.async) {
      command.push("async");
    }
    super(command, cmdOpts);
  }
};
var FunctionDeleteCommand = class extends Command {
  constructor([libraryName], opts) {
    super(["function", "delete", libraryName], opts);
  }
};
var FunctionFlushCommand = class extends Command {
  constructor(opts) {
    super(["function", "flush"], opts);
  }
};
var FunctionListCommand = class extends Command {
  constructor([args], opts) {
    const command = ["function", "list"];
    if (args?.libraryName) {
      command.push("libraryname", args.libraryName);
    }
    if (args?.withCode) {
      command.push("withcode");
    }
    super(command, { deserialize: deserialize2, ...opts });
  }
};
function deserialize2(result) {
  if (!Array.isArray(result)) return [];
  return result.map((libRaw) => {
    const lib = kvArrayToObject(libRaw);
    const functionsParsed = lib.functions.map(
      (fnRaw) => kvArrayToObject(fnRaw)
    );
    return {
      libraryName: lib.library_name,
      engine: lib.engine,
      functions: functionsParsed.map((fn) => ({
        name: fn.name,
        description: fn.description ?? void 0,
        flags: fn.flags
      })),
      libraryCode: lib.library_code
    };
  });
}
var FunctionLoadCommand = class extends Command {
  constructor([args], opts) {
    super(["function", "load", ...args.replace ? ["replace"] : [], args.code], opts);
  }
};
var FunctionStatsCommand = class extends Command {
  constructor(opts) {
    super(["function", "stats"], { deserialize: deserialize3, ...opts });
  }
};
function deserialize3(result) {
  const rawEngines = kvArrayToObject(kvArrayToObject(result).engines);
  const parsedEngines = Object.fromEntries(
    Object.entries(rawEngines).map(([key, value]) => [key, kvArrayToObject(value)])
  );
  const final = {
    engines: Object.fromEntries(
      Object.entries(parsedEngines).map(([key, value]) => [
        key,
        {
          librariesCount: value.libraries_count,
          functionsCount: value.functions_count
        }
      ])
    )
  };
  return final;
}
var GeoAddCommand = class extends Command {
  constructor([key, arg1, ...arg2], opts) {
    const command = ["geoadd", key];
    if ("nx" in arg1 && arg1.nx) {
      command.push("nx");
    } else if ("xx" in arg1 && arg1.xx) {
      command.push("xx");
    }
    if ("ch" in arg1 && arg1.ch) {
      command.push("ch");
    }
    if ("latitude" in arg1 && arg1.latitude) {
      command.push(arg1.longitude, arg1.latitude, arg1.member);
    }
    command.push(
      ...arg2.flatMap(({ latitude, longitude, member }) => [longitude, latitude, member])
    );
    super(command, opts);
  }
};
var GeoDistCommand = class extends Command {
  constructor([key, member1, member2, unit = "M"], opts) {
    super(["GEODIST", key, member1, member2, unit], opts);
  }
};
var GeoHashCommand = class extends Command {
  constructor(cmd, opts) {
    const [key] = cmd;
    const members = Array.isArray(cmd[1]) ? cmd[1] : cmd.slice(1);
    super(["GEOHASH", key, ...members], opts);
  }
};
var GeoPosCommand = class extends Command {
  constructor(cmd, opts) {
    const [key] = cmd;
    const members = Array.isArray(cmd[1]) ? cmd[1] : cmd.slice(1);
    super(["GEOPOS", key, ...members], {
      deserialize: (result) => transform(result),
      ...opts
    });
  }
};
function transform(result) {
  const final = [];
  for (const pos of result) {
    if (!pos?.[0] || !pos?.[1]) {
      continue;
    }
    final.push({ lng: Number.parseFloat(pos[0]), lat: Number.parseFloat(pos[1]) });
  }
  return final;
}
var GeoSearchCommand = class extends Command {
  constructor([key, centerPoint, shape, order, opts], commandOptions) {
    const command = ["GEOSEARCH", key];
    if (centerPoint.type === "FROMMEMBER" || centerPoint.type === "frommember") {
      command.push(centerPoint.type, centerPoint.member);
    }
    if (centerPoint.type === "FROMLONLAT" || centerPoint.type === "fromlonlat") {
      command.push(centerPoint.type, centerPoint.coordinate.lon, centerPoint.coordinate.lat);
    }
    if (shape.type === "BYRADIUS" || shape.type === "byradius") {
      command.push(shape.type, shape.radius, shape.radiusType);
    }
    if (shape.type === "BYBOX" || shape.type === "bybox") {
      command.push(shape.type, shape.rect.width, shape.rect.height, shape.rectType);
    }
    command.push(order);
    if (opts?.count) {
      command.push("COUNT", opts.count.limit, ...opts.count.any ? ["ANY"] : []);
    }
    const transform2 = (result) => {
      if (!opts?.withCoord && !opts?.withDist && !opts?.withHash) {
        return result.map((member) => {
          try {
            return { member: JSON.parse(member) };
          } catch {
            return { member };
          }
        });
      }
      return result.map((members) => {
        let counter = 1;
        const obj = {};
        try {
          obj.member = JSON.parse(members[0]);
        } catch {
          obj.member = members[0];
        }
        if (opts.withDist) {
          obj.dist = Number.parseFloat(members[counter++]);
        }
        if (opts.withHash) {
          obj.hash = members[counter++].toString();
        }
        if (opts.withCoord) {
          obj.coord = {
            long: Number.parseFloat(members[counter][0]),
            lat: Number.parseFloat(members[counter][1])
          };
        }
        return obj;
      });
    };
    super(
      [
        ...command,
        ...opts?.withCoord ? ["WITHCOORD"] : [],
        ...opts?.withDist ? ["WITHDIST"] : [],
        ...opts?.withHash ? ["WITHHASH"] : []
      ],
      {
        deserialize: transform2,
        ...commandOptions
      }
    );
  }
};
var GeoSearchStoreCommand = class extends Command {
  constructor([destination, key, centerPoint, shape, order, opts], commandOptions) {
    const command = ["GEOSEARCHSTORE", destination, key];
    if (centerPoint.type === "FROMMEMBER" || centerPoint.type === "frommember") {
      command.push(centerPoint.type, centerPoint.member);
    }
    if (centerPoint.type === "FROMLONLAT" || centerPoint.type === "fromlonlat") {
      command.push(centerPoint.type, centerPoint.coordinate.lon, centerPoint.coordinate.lat);
    }
    if (shape.type === "BYRADIUS" || shape.type === "byradius") {
      command.push(shape.type, shape.radius, shape.radiusType);
    }
    if (shape.type === "BYBOX" || shape.type === "bybox") {
      command.push(shape.type, shape.rect.width, shape.rect.height, shape.rectType);
    }
    command.push(order);
    if (opts?.count) {
      command.push("COUNT", opts.count.limit, ...opts.count.any ? ["ANY"] : []);
    }
    super([...command, ...opts?.storeDist ? ["STOREDIST"] : []], commandOptions);
  }
};
var GetCommand = class extends Command {
  constructor(cmd, opts) {
    super(["get", ...cmd], opts);
  }
};
var GetBitCommand = class extends Command {
  constructor(cmd, opts) {
    super(["getbit", ...cmd], opts);
  }
};
var GetDelCommand = class extends Command {
  constructor(cmd, opts) {
    super(["getdel", ...cmd], opts);
  }
};
var GetExCommand = class extends Command {
  constructor([key, opts], cmdOpts) {
    const command = ["getex", key];
    if (opts) {
      if ("ex" in opts && typeof opts.ex === "number") {
        command.push("ex", opts.ex);
      } else if ("px" in opts && typeof opts.px === "number") {
        command.push("px", opts.px);
      } else if ("exat" in opts && typeof opts.exat === "number") {
        command.push("exat", opts.exat);
      } else if ("pxat" in opts && typeof opts.pxat === "number") {
        command.push("pxat", opts.pxat);
      } else if ("persist" in opts && opts.persist) {
        command.push("persist");
      }
    }
    super(command, cmdOpts);
  }
};
var GetRangeCommand = class extends Command {
  constructor(cmd, opts) {
    super(["getrange", ...cmd], opts);
  }
};
var GetSetCommand = class extends Command {
  constructor(cmd, opts) {
    super(["getset", ...cmd], opts);
  }
};
var HDelCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hdel", ...cmd], opts);
  }
};
var HExistsCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hexists", ...cmd], opts);
  }
};
var HExpireCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields, seconds, option] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(
      [
        "hexpire",
        key,
        seconds,
        ...option ? [option] : [],
        "FIELDS",
        fieldArray.length,
        ...fieldArray
      ],
      opts
    );
  }
};
var HExpireAtCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields, timestamp, option] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(
      [
        "hexpireat",
        key,
        timestamp,
        ...option ? [option] : [],
        "FIELDS",
        fieldArray.length,
        ...fieldArray
      ],
      opts
    );
  }
};
var HExpireTimeCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(["hexpiretime", key, "FIELDS", fieldArray.length, ...fieldArray], opts);
  }
};
var HPersistCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(["hpersist", key, "FIELDS", fieldArray.length, ...fieldArray], opts);
  }
};
var HPExpireCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields, milliseconds, option] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(
      [
        "hpexpire",
        key,
        milliseconds,
        ...option ? [option] : [],
        "FIELDS",
        fieldArray.length,
        ...fieldArray
      ],
      opts
    );
  }
};
var HPExpireAtCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields, timestamp, option] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(
      [
        "hpexpireat",
        key,
        timestamp,
        ...option ? [option] : [],
        "FIELDS",
        fieldArray.length,
        ...fieldArray
      ],
      opts
    );
  }
};
var HPExpireTimeCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(["hpexpiretime", key, "FIELDS", fieldArray.length, ...fieldArray], opts);
  }
};
var HPTtlCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(["hpttl", key, "FIELDS", fieldArray.length, ...fieldArray], opts);
  }
};
var HGetCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hget", ...cmd], opts);
  }
};
function deserialize4(result) {
  if (result.length === 0) {
    return null;
  }
  const obj = {};
  for (let i = 0; i < result.length; i += 2) {
    const key = result[i];
    const value = result[i + 1];
    try {
      const valueIsNumberAndNotSafeInteger = !Number.isNaN(Number(value)) && !Number.isSafeInteger(Number(value));
      obj[key] = valueIsNumberAndNotSafeInteger ? value : JSON.parse(value);
    } catch {
      obj[key] = value;
    }
  }
  return obj;
}
var HGetAllCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hgetall", ...cmd], {
      deserialize: (result) => deserialize4(result),
      ...opts
    });
  }
};
function deserialize5(fields, result) {
  if (result.every((field) => field === null)) {
    return null;
  }
  const obj = {};
  for (const [i, field] of fields.entries()) {
    try {
      obj[field] = JSON.parse(result[i]);
    } catch {
      obj[field] = result[i];
    }
  }
  return obj;
}
var HMGetCommand = class extends Command {
  constructor([key, ...fields], opts) {
    super(["hmget", key, ...fields], {
      deserialize: (result) => deserialize5(fields, result),
      ...opts
    });
  }
};
var HGetDelCommand = class extends Command {
  constructor([key, ...fields], opts) {
    super(["hgetdel", key, "FIELDS", fields.length, ...fields], {
      deserialize: (result) => deserialize5(fields.map(String), result),
      ...opts
    });
  }
};
var HGetExCommand = class extends Command {
  constructor([key, opts, ...fields], cmdOpts) {
    const command = ["hgetex", key];
    if ("ex" in opts && typeof opts.ex === "number") {
      command.push("EX", opts.ex);
    } else if ("px" in opts && typeof opts.px === "number") {
      command.push("PX", opts.px);
    } else if ("exat" in opts && typeof opts.exat === "number") {
      command.push("EXAT", opts.exat);
    } else if ("pxat" in opts && typeof opts.pxat === "number") {
      command.push("PXAT", opts.pxat);
    } else if ("persist" in opts && opts.persist) {
      command.push("PERSIST");
    }
    command.push("FIELDS", fields.length, ...fields);
    super(command, {
      deserialize: (result) => deserialize5(fields.map(String), result),
      ...cmdOpts
    });
  }
};
var HIncrByCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hincrby", ...cmd], opts);
  }
};
var HIncrByFloatCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hincrbyfloat", ...cmd], opts);
  }
};
var HKeysCommand = class extends Command {
  constructor([key], opts) {
    super(["hkeys", key], opts);
  }
};
var HLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hlen", ...cmd], opts);
  }
};
var HMSetCommand = class extends Command {
  constructor([key, kv], opts) {
    super(["hmset", key, ...Object.entries(kv).flatMap(([field, value]) => [field, value])], opts);
  }
};
var HScanCommand = class extends Command {
  constructor([key, cursor, cmdOpts], opts) {
    const command = ["hscan", key, cursor];
    if (cmdOpts?.match) {
      command.push("match", cmdOpts.match);
    }
    if (typeof cmdOpts?.count === "number") {
      command.push("count", cmdOpts.count);
    }
    super(command, {
      deserialize: deserializeScanResponse,
      ...opts
    });
  }
};
var HSetCommand = class extends Command {
  constructor([key, kv], opts) {
    super(["hset", key, ...Object.entries(kv).flatMap(([field, value]) => [field, value])], opts);
  }
};
var HSetExCommand = class extends Command {
  constructor([key, opts, kv], cmdOpts) {
    const command = ["hsetex", key];
    if (opts.conditional) {
      command.push(opts.conditional.toUpperCase());
    }
    if (opts.expiration) {
      if ("ex" in opts.expiration && typeof opts.expiration.ex === "number") {
        command.push("EX", opts.expiration.ex);
      } else if ("px" in opts.expiration && typeof opts.expiration.px === "number") {
        command.push("PX", opts.expiration.px);
      } else if ("exat" in opts.expiration && typeof opts.expiration.exat === "number") {
        command.push("EXAT", opts.expiration.exat);
      } else if ("pxat" in opts.expiration && typeof opts.expiration.pxat === "number") {
        command.push("PXAT", opts.expiration.pxat);
      } else if ("keepttl" in opts.expiration && opts.expiration.keepttl) {
        command.push("KEEPTTL");
      }
    }
    const entries = Object.entries(kv);
    command.push("FIELDS", entries.length);
    for (const [field, value] of entries) {
      command.push(field, value);
    }
    super(command, cmdOpts);
  }
};
var HSetNXCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hsetnx", ...cmd], opts);
  }
};
var HStrLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hstrlen", ...cmd], opts);
  }
};
var HTtlCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, fields] = cmd;
    const fieldArray = Array.isArray(fields) ? fields : [fields];
    super(["httl", key, "FIELDS", fieldArray.length, ...fieldArray], opts);
  }
};
var HValsCommand = class extends Command {
  constructor(cmd, opts) {
    super(["hvals", ...cmd], opts);
  }
};
var IncrCommand = class extends Command {
  constructor(cmd, opts) {
    super(["incr", ...cmd], opts);
  }
};
var IncrByCommand = class extends Command {
  constructor(cmd, opts) {
    super(["incrby", ...cmd], opts);
  }
};
var IncrByFloatCommand = class extends Command {
  constructor(cmd, opts) {
    super(["incrbyfloat", ...cmd], opts);
  }
};
var JsonArrAppendCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.ARRAPPEND", ...cmd], opts);
  }
};
var JsonArrIndexCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.ARRINDEX", ...cmd], opts);
  }
};
var JsonArrInsertCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.ARRINSERT", ...cmd], opts);
  }
};
var JsonArrLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.ARRLEN", cmd[0], cmd[1] ?? "$"], opts);
  }
};
var JsonArrPopCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.ARRPOP", ...cmd], opts);
  }
};
var JsonArrTrimCommand = class extends Command {
  constructor(cmd, opts) {
    const path = cmd[1] ?? "$";
    const start = cmd[2] ?? 0;
    const stop = cmd[3] ?? 0;
    super(["JSON.ARRTRIM", cmd[0], path, start, stop], opts);
  }
};
var JsonClearCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.CLEAR", ...cmd], opts);
  }
};
var JsonDelCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.DEL", ...cmd], opts);
  }
};
var JsonForgetCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.FORGET", ...cmd], opts);
  }
};
var JsonGetCommand = class extends Command {
  constructor(cmd, opts) {
    const command = ["JSON.GET"];
    if (typeof cmd[1] === "string") {
      command.push(...cmd);
    } else {
      command.push(cmd[0]);
      if (cmd[1]) {
        if (cmd[1].indent) {
          command.push("INDENT", cmd[1].indent);
        }
        if (cmd[1].newline) {
          command.push("NEWLINE", cmd[1].newline);
        }
        if (cmd[1].space) {
          command.push("SPACE", cmd[1].space);
        }
      }
      command.push(...cmd.slice(2));
    }
    super(command, opts);
  }
};
var JsonMergeCommand = class extends Command {
  constructor(cmd, opts) {
    const command = ["JSON.MERGE", ...cmd];
    super(command, opts);
  }
};
var JsonMGetCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.MGET", ...cmd[0], cmd[1]], opts);
  }
};
var JsonMSetCommand = class extends Command {
  constructor(cmd, opts) {
    const command = ["JSON.MSET"];
    for (const c of cmd) {
      command.push(c.key, c.path, c.value);
    }
    super(command, opts);
  }
};
var JsonNumIncrByCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.NUMINCRBY", ...cmd], opts);
  }
};
var JsonNumMultByCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.NUMMULTBY", ...cmd], opts);
  }
};
var JsonObjKeysCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.OBJKEYS", ...cmd], opts);
  }
};
var JsonObjLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.OBJLEN", ...cmd], opts);
  }
};
var JsonRespCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.RESP", ...cmd], opts);
  }
};
var JsonSetCommand = class extends Command {
  constructor(cmd, opts) {
    const command = ["JSON.SET", cmd[0], cmd[1], cmd[2]];
    if (cmd[3]) {
      if (cmd[3].nx) {
        command.push("NX");
      } else if (cmd[3].xx) {
        command.push("XX");
      }
    }
    super(command, opts);
  }
};
var JsonStrAppendCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.STRAPPEND", ...cmd], opts);
  }
};
var JsonStrLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.STRLEN", ...cmd], opts);
  }
};
var JsonToggleCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.TOGGLE", ...cmd], opts);
  }
};
var JsonTypeCommand = class extends Command {
  constructor(cmd, opts) {
    super(["JSON.TYPE", ...cmd], opts);
  }
};
var KeysCommand = class extends Command {
  constructor(cmd, opts) {
    super(["keys", ...cmd], opts);
  }
};
var LIndexCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lindex", ...cmd], opts);
  }
};
var LInsertCommand = class extends Command {
  constructor(cmd, opts) {
    super(["linsert", ...cmd], opts);
  }
};
var LLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["llen", ...cmd], opts);
  }
};
var LMoveCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lmove", ...cmd], opts);
  }
};
var LmPopCommand = class extends Command {
  constructor(cmd, opts) {
    const [numkeys, keys, direction, count] = cmd;
    super(["LMPOP", numkeys, ...keys, direction, ...count ? ["COUNT", count] : []], opts);
  }
};
var LPopCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lpop", ...cmd], opts);
  }
};
var LPosCommand = class extends Command {
  constructor(cmd, opts) {
    const args = ["lpos", cmd[0], cmd[1]];
    if (typeof cmd[2]?.rank === "number") {
      args.push("rank", cmd[2].rank);
    }
    if (typeof cmd[2]?.count === "number") {
      args.push("count", cmd[2].count);
    }
    if (typeof cmd[2]?.maxLen === "number") {
      args.push("maxLen", cmd[2].maxLen);
    }
    super(args, opts);
  }
};
var LPushCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lpush", ...cmd], opts);
  }
};
var LPushXCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lpushx", ...cmd], opts);
  }
};
var LRangeCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lrange", ...cmd], opts);
  }
};
var LRemCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lrem", ...cmd], opts);
  }
};
var LSetCommand = class extends Command {
  constructor(cmd, opts) {
    super(["lset", ...cmd], opts);
  }
};
var LTrimCommand = class extends Command {
  constructor(cmd, opts) {
    super(["ltrim", ...cmd], opts);
  }
};
var MGetCommand = class extends Command {
  constructor(cmd, opts) {
    const keys = Array.isArray(cmd[0]) ? cmd[0] : cmd;
    super(["mget", ...keys], opts);
  }
};
var MSetCommand = class extends Command {
  constructor([kv], opts) {
    super(["mset", ...Object.entries(kv).flatMap(([key, value]) => [key, value])], opts);
  }
};
var MSetNXCommand = class extends Command {
  constructor([kv], opts) {
    super(["msetnx", ...Object.entries(kv).flat()], opts);
  }
};
var PersistCommand = class extends Command {
  constructor(cmd, opts) {
    super(["persist", ...cmd], opts);
  }
};
var PExpireCommand = class extends Command {
  constructor(cmd, opts) {
    super(["pexpire", ...cmd], opts);
  }
};
var PExpireAtCommand = class extends Command {
  constructor(cmd, opts) {
    super(["pexpireat", ...cmd], opts);
  }
};
var PfAddCommand = class extends Command {
  constructor(cmd, opts) {
    super(["pfadd", ...cmd], opts);
  }
};
var PfCountCommand = class extends Command {
  constructor(cmd, opts) {
    super(["pfcount", ...cmd], opts);
  }
};
var PfMergeCommand = class extends Command {
  constructor(cmd, opts) {
    super(["pfmerge", ...cmd], opts);
  }
};
var PingCommand = class extends Command {
  constructor(cmd, opts) {
    const command = ["ping"];
    if (cmd?.[0] !== void 0) {
      command.push(cmd[0]);
    }
    super(command, opts);
  }
};
var PSetEXCommand = class extends Command {
  constructor(cmd, opts) {
    super(["psetex", ...cmd], opts);
  }
};
var PTtlCommand = class extends Command {
  constructor(cmd, opts) {
    super(["pttl", ...cmd], opts);
  }
};
var PublishCommand = class extends Command {
  constructor(cmd, opts) {
    super(["publish", ...cmd], opts);
  }
};
var RandomKeyCommand = class extends Command {
  constructor(opts) {
    super(["randomkey"], opts);
  }
};
var RenameCommand = class extends Command {
  constructor(cmd, opts) {
    super(["rename", ...cmd], opts);
  }
};
var RenameNXCommand = class extends Command {
  constructor(cmd, opts) {
    super(["renamenx", ...cmd], opts);
  }
};
var RPopCommand = class extends Command {
  constructor(cmd, opts) {
    super(["rpop", ...cmd], opts);
  }
};
var RPushCommand = class extends Command {
  constructor(cmd, opts) {
    super(["rpush", ...cmd], opts);
  }
};
var RPushXCommand = class extends Command {
  constructor(cmd, opts) {
    super(["rpushx", ...cmd], opts);
  }
};
var SAddCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sadd", ...cmd], opts);
  }
};
var ScanCommand = class extends Command {
  constructor([cursor, opts], cmdOpts) {
    const command = ["scan", cursor];
    if (opts?.match) {
      command.push("match", opts.match);
    }
    if (typeof opts?.count === "number") {
      command.push("count", opts.count);
    }
    if (opts && "withType" in opts && opts.withType === true) {
      command.push("withtype");
    } else if (opts && "type" in opts && opts.type && opts.type.length > 0) {
      command.push("type", opts.type);
    }
    super(command, {
      // @ts-expect-error ignore types here
      deserialize: opts?.withType ? deserializeScanWithTypesResponse : deserializeScanResponse,
      ...cmdOpts
    });
  }
};
var SCardCommand = class extends Command {
  constructor(cmd, opts) {
    super(["scard", ...cmd], opts);
  }
};
var ScriptExistsCommand = class extends Command {
  constructor(hashes, opts) {
    super(["script", "exists", ...hashes], {
      deserialize: (result) => result,
      ...opts
    });
  }
};
var ScriptFlushCommand = class extends Command {
  constructor([opts], cmdOpts) {
    const cmd = ["script", "flush"];
    if (opts?.sync) {
      cmd.push("sync");
    } else if (opts?.async) {
      cmd.push("async");
    }
    super(cmd, cmdOpts);
  }
};
var ScriptLoadCommand = class extends Command {
  constructor(args, opts) {
    super(["script", "load", ...args], opts);
  }
};
var SDiffCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sdiff", ...cmd], opts);
  }
};
var SDiffStoreCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sdiffstore", ...cmd], opts);
  }
};
var SetCommand = class extends Command {
  constructor([key, value, opts], cmdOpts) {
    const command = ["set", key, value];
    if (opts) {
      if ("nx" in opts && opts.nx) {
        command.push("nx");
      } else if ("xx" in opts && opts.xx) {
        command.push("xx");
      }
      if ("get" in opts && opts.get) {
        command.push("get");
      }
      if ("ex" in opts && typeof opts.ex === "number") {
        command.push("ex", opts.ex);
      } else if ("px" in opts && typeof opts.px === "number") {
        command.push("px", opts.px);
      } else if ("exat" in opts && typeof opts.exat === "number") {
        command.push("exat", opts.exat);
      } else if ("pxat" in opts && typeof opts.pxat === "number") {
        command.push("pxat", opts.pxat);
      } else if ("keepTtl" in opts && opts.keepTtl) {
        command.push("keepTtl");
      }
    }
    super(command, cmdOpts);
  }
};
var SetBitCommand = class extends Command {
  constructor(cmd, opts) {
    super(["setbit", ...cmd], opts);
  }
};
var SetExCommand = class extends Command {
  constructor(cmd, opts) {
    super(["setex", ...cmd], opts);
  }
};
var SetNxCommand = class extends Command {
  constructor(cmd, opts) {
    super(["setnx", ...cmd], opts);
  }
};
var SetRangeCommand = class extends Command {
  constructor(cmd, opts) {
    super(["setrange", ...cmd], opts);
  }
};
var SInterCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sinter", ...cmd], opts);
  }
};
var SInterCardCommand = class extends Command {
  constructor(cmd, cmdOpts) {
    const [keys, opts] = cmd;
    const command = ["sintercard", keys.length, ...keys];
    if (opts?.limit !== void 0) {
      command.push("LIMIT", opts.limit);
    }
    super(command, cmdOpts);
  }
};
var SInterStoreCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sinterstore", ...cmd], opts);
  }
};
var SIsMemberCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sismember", ...cmd], opts);
  }
};
var SMembersCommand = class extends Command {
  constructor(cmd, opts) {
    super(["smembers", ...cmd], opts);
  }
};
var SMIsMemberCommand = class extends Command {
  constructor(cmd, opts) {
    super(["smismember", cmd[0], ...cmd[1]], opts);
  }
};
var SMoveCommand = class extends Command {
  constructor(cmd, opts) {
    super(["smove", ...cmd], opts);
  }
};
var SPopCommand = class extends Command {
  constructor([key, count], opts) {
    const command = ["spop", key];
    if (typeof count === "number") {
      command.push(count);
    }
    super(command, opts);
  }
};
var SRandMemberCommand = class extends Command {
  constructor([key, count], opts) {
    const command = ["srandmember", key];
    if (typeof count === "number") {
      command.push(count);
    }
    super(command, opts);
  }
};
var SRemCommand = class extends Command {
  constructor(cmd, opts) {
    super(["srem", ...cmd], opts);
  }
};
var SScanCommand = class extends Command {
  constructor([key, cursor, opts], cmdOpts) {
    const command = ["sscan", key, cursor];
    if (opts?.match) {
      command.push("match", opts.match);
    }
    if (typeof opts?.count === "number") {
      command.push("count", opts.count);
    }
    super(command, {
      deserialize: deserializeScanResponse,
      ...cmdOpts
    });
  }
};
var StrLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["strlen", ...cmd], opts);
  }
};
var SUnionCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sunion", ...cmd], opts);
  }
};
var SUnionStoreCommand = class extends Command {
  constructor(cmd, opts) {
    super(["sunionstore", ...cmd], opts);
  }
};
var TimeCommand = class extends Command {
  constructor(opts) {
    super(["time"], opts);
  }
};
var TouchCommand = class extends Command {
  constructor(cmd, opts) {
    super(["touch", ...cmd], opts);
  }
};
var TtlCommand = class extends Command {
  constructor(cmd, opts) {
    super(["ttl", ...cmd], opts);
  }
};
var TypeCommand = class extends Command {
  constructor(cmd, opts) {
    super(["type", ...cmd], opts);
  }
};
var UnlinkCommand = class extends Command {
  constructor(cmd, opts) {
    super(["unlink", ...cmd], opts);
  }
};
var XAckCommand = class extends Command {
  constructor([key, group, id], opts) {
    const ids = Array.isArray(id) ? [...id] : [id];
    super(["XACK", key, group, ...ids], opts);
  }
};
var XAckDelCommand = class extends Command {
  constructor([key, group, opts, ...ids], cmdOpts) {
    const command = ["XACKDEL", key, group];
    command.push(opts.toUpperCase(), "IDS", ids.length, ...ids);
    super(command, cmdOpts);
  }
};
var XAddCommand = class extends Command {
  constructor([key, id, entries, opts], commandOptions) {
    const command = ["XADD", key];
    if (opts) {
      if (opts.nomkStream) {
        command.push("NOMKSTREAM");
      }
      if (opts.trim) {
        command.push(opts.trim.type, opts.trim.comparison, opts.trim.threshold);
        if (opts.trim.limit !== void 0) {
          command.push("LIMIT", opts.trim.limit);
        }
      }
    }
    command.push(id);
    for (const [k, v] of Object.entries(entries)) {
      command.push(k, v);
    }
    super(command, commandOptions);
  }
};
var XAutoClaim = class extends Command {
  constructor([key, group, consumer, minIdleTime, start, options], opts) {
    const commands = [];
    if (options?.count) {
      commands.push("COUNT", options.count);
    }
    if (options?.justId) {
      commands.push("JUSTID");
    }
    super(["XAUTOCLAIM", key, group, consumer, minIdleTime, start, ...commands], opts);
  }
};
var XClaimCommand = class extends Command {
  constructor([key, group, consumer, minIdleTime, id, options], opts) {
    const ids = Array.isArray(id) ? [...id] : [id];
    const commands = [];
    if (options?.idleMS) {
      commands.push("IDLE", options.idleMS);
    }
    if (options?.idleMS) {
      commands.push("TIME", options.timeMS);
    }
    if (options?.retryCount) {
      commands.push("RETRYCOUNT", options.retryCount);
    }
    if (options?.force) {
      commands.push("FORCE");
    }
    if (options?.justId) {
      commands.push("JUSTID");
    }
    if (options?.lastId) {
      commands.push("LASTID", options.lastId);
    }
    super(["XCLAIM", key, group, consumer, minIdleTime, ...ids, ...commands], opts);
  }
};
var XDelCommand = class extends Command {
  constructor([key, ids], opts) {
    const cmds = Array.isArray(ids) ? [...ids] : [ids];
    super(["XDEL", key, ...cmds], opts);
  }
};
var XDelExCommand = class extends Command {
  constructor([key, opts, ...ids], cmdOpts) {
    const command = ["XDELEX", key];
    if (opts) {
      command.push(opts.toUpperCase());
    }
    command.push("IDS", ids.length, ...ids);
    super(command, cmdOpts);
  }
};
var XGroupCommand = class extends Command {
  constructor([key, opts], commandOptions) {
    const command = ["XGROUP"];
    switch (opts.type) {
      case "CREATE": {
        command.push("CREATE", key, opts.group, opts.id);
        if (opts.options) {
          if (opts.options.MKSTREAM) {
            command.push("MKSTREAM");
          }
          if (opts.options.ENTRIESREAD !== void 0) {
            command.push("ENTRIESREAD", opts.options.ENTRIESREAD.toString());
          }
        }
        break;
      }
      case "CREATECONSUMER": {
        command.push("CREATECONSUMER", key, opts.group, opts.consumer);
        break;
      }
      case "DELCONSUMER": {
        command.push("DELCONSUMER", key, opts.group, opts.consumer);
        break;
      }
      case "DESTROY": {
        command.push("DESTROY", key, opts.group);
        break;
      }
      case "SETID": {
        command.push("SETID", key, opts.group, opts.id);
        if (opts.options?.ENTRIESREAD !== void 0) {
          command.push("ENTRIESREAD", opts.options.ENTRIESREAD.toString());
        }
        break;
      }
      default: {
        throw new Error("Invalid XGROUP");
      }
    }
    super(command, commandOptions);
  }
};
var XInfoCommand = class extends Command {
  constructor([key, options], opts) {
    const cmds = [];
    if (options.type === "CONSUMERS") {
      cmds.push("CONSUMERS", key, options.group);
    } else {
      cmds.push("GROUPS", key);
    }
    super(["XINFO", ...cmds], opts);
  }
};
var XLenCommand = class extends Command {
  constructor(cmd, opts) {
    super(["XLEN", ...cmd], opts);
  }
};
var XPendingCommand = class extends Command {
  constructor([key, group, start, end, count, options], opts) {
    const consumers = options?.consumer === void 0 ? [] : Array.isArray(options.consumer) ? [...options.consumer] : [options.consumer];
    super(
      [
        "XPENDING",
        key,
        group,
        ...options?.idleTime ? ["IDLE", options.idleTime] : [],
        start,
        end,
        count,
        ...consumers
      ],
      opts
    );
  }
};
function deserialize6(result) {
  const obj = {};
  for (const e of result) {
    for (let i = 0; i < e.length; i += 2) {
      const streamId = e[i];
      const entries = e[i + 1];
      if (!(streamId in obj)) {
        obj[streamId] = {};
      }
      for (let j = 0; j < entries.length; j += 2) {
        const field = entries[j];
        const value = entries[j + 1];
        try {
          obj[streamId][field] = JSON.parse(value);
        } catch {
          obj[streamId][field] = value;
        }
      }
    }
  }
  return obj;
}
var XRangeCommand = class extends Command {
  constructor([key, start, end, count], opts) {
    const command = ["XRANGE", key, start, end];
    if (typeof count === "number") {
      command.push("COUNT", count);
    }
    super(command, {
      deserialize: (result) => deserialize6(result),
      ...opts
    });
  }
};
var UNBALANCED_XREAD_ERR = "ERR Unbalanced XREAD list of streams: for each stream key an ID or '$' must be specified";
var XReadCommand = class extends Command {
  constructor([key, id, options], opts) {
    if (Array.isArray(key) && Array.isArray(id) && key.length !== id.length) {
      throw new Error(UNBALANCED_XREAD_ERR);
    }
    const commands = [];
    if (typeof options?.count === "number") {
      commands.push("COUNT", options.count);
    }
    if (typeof options?.blockMS === "number") {
      commands.push("BLOCK", options.blockMS);
    }
    commands.push(
      "STREAMS",
      ...Array.isArray(key) ? [...key] : [key],
      ...Array.isArray(id) ? [...id] : [id]
    );
    super(["XREAD", ...commands], opts);
  }
};
var UNBALANCED_XREADGROUP_ERR = "ERR Unbalanced XREADGROUP list of streams: for each stream key an ID or '$' must be specified";
var XReadGroupCommand = class extends Command {
  constructor([group, consumer, key, id, options], opts) {
    if (Array.isArray(key) && Array.isArray(id) && key.length !== id.length) {
      throw new Error(UNBALANCED_XREADGROUP_ERR);
    }
    const commands = [];
    if (typeof options?.count === "number") {
      commands.push("COUNT", options.count);
    }
    if (typeof options?.blockMS === "number") {
      commands.push("BLOCK", options.blockMS);
    }
    if (typeof options?.NOACK === "boolean" && options.NOACK) {
      commands.push("NOACK");
    }
    commands.push(
      "STREAMS",
      ...Array.isArray(key) ? [...key] : [key],
      ...Array.isArray(id) ? [...id] : [id]
    );
    super(["XREADGROUP", "GROUP", group, consumer, ...commands], opts);
  }
};
var XRevRangeCommand = class extends Command {
  constructor([key, end, start, count], opts) {
    const command = ["XREVRANGE", key, end, start];
    if (typeof count === "number") {
      command.push("COUNT", count);
    }
    super(command, {
      deserialize: (result) => deserialize7(result),
      ...opts
    });
  }
};
function deserialize7(result) {
  const obj = {};
  for (const e of result) {
    for (let i = 0; i < e.length; i += 2) {
      const streamId = e[i];
      const entries = e[i + 1];
      if (!(streamId in obj)) {
        obj[streamId] = {};
      }
      for (let j = 0; j < entries.length; j += 2) {
        const field = entries[j];
        const value = entries[j + 1];
        try {
          obj[streamId][field] = JSON.parse(value);
        } catch {
          obj[streamId][field] = value;
        }
      }
    }
  }
  return obj;
}
var XTrimCommand = class extends Command {
  constructor([key, options], opts) {
    const { limit, strategy, threshold, exactness = "~" } = options;
    super(["XTRIM", key, strategy, exactness, threshold, ...limit ? ["LIMIT", limit] : []], opts);
  }
};
var ZAddCommand = class extends Command {
  constructor([key, arg1, ...arg2], opts) {
    const command = ["zadd", key];
    if ("nx" in arg1 && arg1.nx) {
      command.push("nx");
    } else if ("xx" in arg1 && arg1.xx) {
      command.push("xx");
    }
    if ("ch" in arg1 && arg1.ch) {
      command.push("ch");
    }
    if ("incr" in arg1 && arg1.incr) {
      command.push("incr");
    }
    if ("lt" in arg1 && arg1.lt) {
      command.push("lt");
    } else if ("gt" in arg1 && arg1.gt) {
      command.push("gt");
    }
    if ("score" in arg1 && "member" in arg1) {
      command.push(arg1.score, arg1.member);
    }
    command.push(...arg2.flatMap(({ score, member }) => [score, member]));
    super(command, opts);
  }
};
var ZCardCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zcard", ...cmd], opts);
  }
};
var ZCountCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zcount", ...cmd], opts);
  }
};
var ZIncrByCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zincrby", ...cmd], opts);
  }
};
var ZInterStoreCommand = class extends Command {
  constructor([destination, numKeys, keyOrKeys, opts], cmdOpts) {
    const command = ["zinterstore", destination, numKeys];
    if (Array.isArray(keyOrKeys)) {
      command.push(...keyOrKeys);
    } else {
      command.push(keyOrKeys);
    }
    if (opts) {
      if ("weights" in opts && opts.weights) {
        command.push("weights", ...opts.weights);
      } else if ("weight" in opts && typeof opts.weight === "number") {
        command.push("weights", opts.weight);
      }
      if ("aggregate" in opts) {
        command.push("aggregate", opts.aggregate);
      }
    }
    super(command, cmdOpts);
  }
};
var ZLexCountCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zlexcount", ...cmd], opts);
  }
};
var ZPopMaxCommand = class extends Command {
  constructor([key, count], opts) {
    const command = ["zpopmax", key];
    if (typeof count === "number") {
      command.push(count);
    }
    super(command, opts);
  }
};
var ZPopMinCommand = class extends Command {
  constructor([key, count], opts) {
    const command = ["zpopmin", key];
    if (typeof count === "number") {
      command.push(count);
    }
    super(command, opts);
  }
};
var ZRangeCommand = class extends Command {
  constructor([key, min, max, opts], cmdOpts) {
    const command = ["zrange", key, min, max];
    if (opts?.byScore) {
      command.push("byscore");
    }
    if (opts?.byLex) {
      command.push("bylex");
    }
    if (opts?.rev) {
      command.push("rev");
    }
    if (opts?.count !== void 0 && opts.offset !== void 0) {
      command.push("limit", opts.offset, opts.count);
    }
    if (opts?.withScores) {
      command.push("withscores");
    }
    super(command, cmdOpts);
  }
};
var ZRankCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zrank", ...cmd], opts);
  }
};
var ZRemCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zrem", ...cmd], opts);
  }
};
var ZRemRangeByLexCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zremrangebylex", ...cmd], opts);
  }
};
var ZRemRangeByRankCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zremrangebyrank", ...cmd], opts);
  }
};
var ZRemRangeByScoreCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zremrangebyscore", ...cmd], opts);
  }
};
var ZRevRankCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zrevrank", ...cmd], opts);
  }
};
var ZScanCommand = class extends Command {
  constructor([key, cursor, opts], cmdOpts) {
    const command = ["zscan", key, cursor];
    if (opts?.match) {
      command.push("match", opts.match);
    }
    if (typeof opts?.count === "number") {
      command.push("count", opts.count);
    }
    super(command, {
      deserialize: deserializeScanResponse,
      ...cmdOpts
    });
  }
};
var ZScoreCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zscore", ...cmd], opts);
  }
};
var ZUnionCommand = class extends Command {
  constructor([numKeys, keyOrKeys, opts], cmdOpts) {
    const command = ["zunion", numKeys];
    if (Array.isArray(keyOrKeys)) {
      command.push(...keyOrKeys);
    } else {
      command.push(keyOrKeys);
    }
    if (opts) {
      if ("weights" in opts && opts.weights) {
        command.push("weights", ...opts.weights);
      } else if ("weight" in opts && typeof opts.weight === "number") {
        command.push("weights", opts.weight);
      }
      if ("aggregate" in opts) {
        command.push("aggregate", opts.aggregate);
      }
      if (opts.withScores) {
        command.push("withscores");
      }
    }
    super(command, cmdOpts);
  }
};
var ZUnionStoreCommand = class extends Command {
  constructor([destination, numKeys, keyOrKeys, opts], cmdOpts) {
    const command = ["zunionstore", destination, numKeys];
    if (Array.isArray(keyOrKeys)) {
      command.push(...keyOrKeys);
    } else {
      command.push(keyOrKeys);
    }
    if (opts) {
      if ("weights" in opts && opts.weights) {
        command.push("weights", ...opts.weights);
      } else if ("weight" in opts && typeof opts.weight === "number") {
        command.push("weights", opts.weight);
      }
      if ("aggregate" in opts) {
        command.push("aggregate", opts.aggregate);
      }
    }
    super(command, cmdOpts);
  }
};
var ZDiffStoreCommand = class extends Command {
  constructor(cmd, opts) {
    super(["zdiffstore", ...cmd], opts);
  }
};
var ZMScoreCommand = class extends Command {
  constructor(cmd, opts) {
    const [key, members] = cmd;
    super(["zmscore", key, ...members], opts);
  }
};
var Pipeline = class {
  client;
  commands;
  commandOptions;
  multiExec;
  constructor(opts) {
    this.client = opts.client;
    this.commands = [];
    this.commandOptions = opts.commandOptions;
    this.multiExec = opts.multiExec ?? false;
    if (this.commandOptions?.latencyLogging) {
      const originalExec = this.exec.bind(this);
      this.exec = async (options) => {
        const start = performance.now();
        const result = await (options ? originalExec(options) : originalExec());
        const end = performance.now();
        const loggerResult = (end - start).toFixed(2);
        console.log(
          `Latency for \x1B[38;2;19;185;39m${this.multiExec ? ["MULTI-EXEC"] : ["PIPELINE"].toString().toUpperCase()}\x1B[0m: \x1B[38;2;0;255;255m${loggerResult} ms\x1B[0m`
        );
        return result;
      };
    }
  }
  exec = async (options) => {
    if (this.commands.length === 0) {
      throw new Error("Pipeline is empty");
    }
    const path = this.multiExec ? ["multi-exec"] : ["pipeline"];
    const res = await this.client.request({
      path,
      body: Object.values(this.commands).map((c) => c.command)
    });
    return options?.keepErrors ? res.map(({ error, result }, i) => {
      return {
        error,
        result: this.commands[i].deserialize(result)
      };
    }) : res.map(({ error, result }, i) => {
      if (error) {
        throw new UpstashError(
          `Command ${i + 1} [ ${this.commands[i].command[0]} ] failed: ${error}`
        );
      }
      return this.commands[i].deserialize(result);
    });
  };
  /**
   * Returns the length of pipeline before the execution
   */
  length() {
    return this.commands.length;
  }
  /**
   * Pushes a command into the pipeline and returns a chainable instance of the
   * pipeline
   */
  chain(command) {
    this.commands.push(command);
    return this;
  }
  /**
   * @see https://redis.io/commands/append
   */
  append = (...args) => this.chain(new AppendCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/bitcount
   */
  bitcount = (...args) => this.chain(new BitCountCommand(args, this.commandOptions));
  /**
   * Returns an instance that can be used to execute `BITFIELD` commands on one key.
   *
   * @example
   * ```typescript
   * redis.set("mykey", 0);
   * const result = await redis.pipeline()
   *   .bitfield("mykey")
   *   .set("u4", 0, 16)
   *   .incr("u4", "#1", 1)
   *   .exec();
   * console.log(result); // [[0, 1]]
   * ```
   *
   * @see https://redis.io/commands/bitfield
   */
  bitfield = (...args) => new BitFieldCommand(args, this.client, this.commandOptions, this.chain.bind(this));
  /**
   * @see https://redis.io/commands/bitop
   */
  bitop = (op, destinationKey, sourceKey, ...sourceKeys) => this.chain(
    new BitOpCommand([op, destinationKey, sourceKey, ...sourceKeys], this.commandOptions)
  );
  /**
   * @see https://redis.io/commands/bitpos
   */
  bitpos = (...args) => this.chain(new BitPosCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/client-setinfo
   */
  clientSetinfo = (...args) => this.chain(new ClientSetInfoCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/copy
   */
  copy = (...args) => this.chain(new CopyCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zdiffstore
   */
  zdiffstore = (...args) => this.chain(new ZDiffStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/dbsize
   */
  dbsize = () => this.chain(new DBSizeCommand(this.commandOptions));
  /**
   * @see https://redis.io/commands/decr
   */
  decr = (...args) => this.chain(new DecrCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/decrby
   */
  decrby = (...args) => this.chain(new DecrByCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/del
   */
  del = (...args) => this.chain(new DelCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/echo
   */
  echo = (...args) => this.chain(new EchoCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/eval_ro
   */
  evalRo = (...args) => this.chain(new EvalROCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/eval
   */
  eval = (...args) => this.chain(new EvalCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/evalsha_ro
   */
  evalshaRo = (...args) => this.chain(new EvalshaROCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/evalsha
   */
  evalsha = (...args) => this.chain(new EvalshaCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/exists
   */
  exists = (...args) => this.chain(new ExistsCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/expire
   */
  expire = (...args) => this.chain(new ExpireCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/expireat
   */
  expireat = (...args) => this.chain(new ExpireAtCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/flushall
   */
  flushall = (args) => this.chain(new FlushAllCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/flushdb
   */
  flushdb = (...args) => this.chain(new FlushDBCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/geoadd
   */
  geoadd = (...args) => this.chain(new GeoAddCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/geodist
   */
  geodist = (...args) => this.chain(new GeoDistCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/geopos
   */
  geopos = (...args) => this.chain(new GeoPosCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/geohash
   */
  geohash = (...args) => this.chain(new GeoHashCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/geosearch
   */
  geosearch = (...args) => this.chain(new GeoSearchCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/geosearchstore
   */
  geosearchstore = (...args) => this.chain(new GeoSearchStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/get
   */
  get = (...args) => this.chain(new GetCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/getbit
   */
  getbit = (...args) => this.chain(new GetBitCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/getdel
   */
  getdel = (...args) => this.chain(new GetDelCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/getex
   */
  getex = (...args) => this.chain(new GetExCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/getrange
   */
  getrange = (...args) => this.chain(new GetRangeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/getset
   */
  getset = (key, value) => this.chain(new GetSetCommand([key, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/hdel
   */
  hdel = (...args) => this.chain(new HDelCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hexists
   */
  hexists = (...args) => this.chain(new HExistsCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hexpire
   */
  hexpire = (...args) => this.chain(new HExpireCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hexpireat
   */
  hexpireat = (...args) => this.chain(new HExpireAtCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hexpiretime
   */
  hexpiretime = (...args) => this.chain(new HExpireTimeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/httl
   */
  httl = (...args) => this.chain(new HTtlCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hpexpire
   */
  hpexpire = (...args) => this.chain(new HPExpireCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hpexpireat
   */
  hpexpireat = (...args) => this.chain(new HPExpireAtCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hpexpiretime
   */
  hpexpiretime = (...args) => this.chain(new HPExpireTimeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hpttl
   */
  hpttl = (...args) => this.chain(new HPTtlCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hpersist
   */
  hpersist = (...args) => this.chain(new HPersistCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hget
   */
  hget = (...args) => this.chain(new HGetCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hgetall
   */
  hgetall = (...args) => this.chain(new HGetAllCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hgetdel
   */
  hgetdel = (...args) => this.chain(new HGetDelCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hgetex
   */
  hgetex = (...args) => this.chain(new HGetExCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hincrby
   */
  hincrby = (...args) => this.chain(new HIncrByCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hincrbyfloat
   */
  hincrbyfloat = (...args) => this.chain(new HIncrByFloatCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hkeys
   */
  hkeys = (...args) => this.chain(new HKeysCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hlen
   */
  hlen = (...args) => this.chain(new HLenCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hmget
   */
  hmget = (...args) => this.chain(new HMGetCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hmset
   */
  hmset = (key, kv) => this.chain(new HMSetCommand([key, kv], this.commandOptions));
  /**
   * @see https://redis.io/commands/hrandfield
   */
  hrandfield = (key, count, withValues) => this.chain(new HRandFieldCommand([key, count, withValues], this.commandOptions));
  /**
   * @see https://redis.io/commands/hscan
   */
  hscan = (...args) => this.chain(new HScanCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hset
   */
  hset = (key, kv) => this.chain(new HSetCommand([key, kv], this.commandOptions));
  /**
   * @see https://redis.io/commands/hsetex
   */
  hsetex = (...args) => this.chain(new HSetExCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hsetnx
   */
  hsetnx = (key, field, value) => this.chain(new HSetNXCommand([key, field, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/hstrlen
   */
  hstrlen = (...args) => this.chain(new HStrLenCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/hvals
   */
  hvals = (...args) => this.chain(new HValsCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/incr
   */
  incr = (...args) => this.chain(new IncrCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/incrby
   */
  incrby = (...args) => this.chain(new IncrByCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/incrbyfloat
   */
  incrbyfloat = (...args) => this.chain(new IncrByFloatCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/keys
   */
  keys = (...args) => this.chain(new KeysCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lindex
   */
  lindex = (...args) => this.chain(new LIndexCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/linsert
   */
  linsert = (key, direction, pivot, value) => this.chain(new LInsertCommand([key, direction, pivot, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/llen
   */
  llen = (...args) => this.chain(new LLenCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lmove
   */
  lmove = (...args) => this.chain(new LMoveCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lpop
   */
  lpop = (...args) => this.chain(new LPopCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lmpop
   */
  lmpop = (...args) => this.chain(new LmPopCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lpos
   */
  lpos = (...args) => this.chain(new LPosCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lpush
   */
  lpush = (key, ...elements) => this.chain(new LPushCommand([key, ...elements], this.commandOptions));
  /**
   * @see https://redis.io/commands/lpushx
   */
  lpushx = (key, ...elements) => this.chain(new LPushXCommand([key, ...elements], this.commandOptions));
  /**
   * @see https://redis.io/commands/lrange
   */
  lrange = (...args) => this.chain(new LRangeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/lrem
   */
  lrem = (key, count, value) => this.chain(new LRemCommand([key, count, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/lset
   */
  lset = (key, index, value) => this.chain(new LSetCommand([key, index, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/ltrim
   */
  ltrim = (...args) => this.chain(new LTrimCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/mget
   */
  mget = (...args) => this.chain(new MGetCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/mset
   */
  mset = (kv) => this.chain(new MSetCommand([kv], this.commandOptions));
  /**
   * @see https://redis.io/commands/msetnx
   */
  msetnx = (kv) => this.chain(new MSetNXCommand([kv], this.commandOptions));
  /**
   * @see https://redis.io/commands/persist
   */
  persist = (...args) => this.chain(new PersistCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/pexpire
   */
  pexpire = (...args) => this.chain(new PExpireCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/pexpireat
   */
  pexpireat = (...args) => this.chain(new PExpireAtCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/pfadd
   */
  pfadd = (...args) => this.chain(new PfAddCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/pfcount
   */
  pfcount = (...args) => this.chain(new PfCountCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/pfmerge
   */
  pfmerge = (...args) => this.chain(new PfMergeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/ping
   */
  ping = (args) => this.chain(new PingCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/psetex
   */
  psetex = (key, ttl, value) => this.chain(new PSetEXCommand([key, ttl, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/pttl
   */
  pttl = (...args) => this.chain(new PTtlCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/publish
   */
  publish = (...args) => this.chain(new PublishCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/randomkey
   */
  randomkey = () => this.chain(new RandomKeyCommand(this.commandOptions));
  /**
   * @see https://redis.io/commands/rename
   */
  rename = (...args) => this.chain(new RenameCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/renamenx
   */
  renamenx = (...args) => this.chain(new RenameNXCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/rpop
   */
  rpop = (...args) => this.chain(new RPopCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/rpush
   */
  rpush = (key, ...elements) => this.chain(new RPushCommand([key, ...elements], this.commandOptions));
  /**
   * @see https://redis.io/commands/rpushx
   */
  rpushx = (key, ...elements) => this.chain(new RPushXCommand([key, ...elements], this.commandOptions));
  /**
   * @see https://redis.io/commands/sadd
   */
  sadd = (key, member, ...members) => this.chain(new SAddCommand([key, member, ...members], this.commandOptions));
  /**
   * @see https://redis.io/commands/scan
   */
  scan = (...args) => this.chain(new ScanCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/scard
   */
  scard = (...args) => this.chain(new SCardCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/script-exists
   */
  scriptExists = (...args) => this.chain(new ScriptExistsCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/script-flush
   */
  scriptFlush = (...args) => this.chain(new ScriptFlushCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/script-load
   */
  scriptLoad = (...args) => this.chain(new ScriptLoadCommand(args, this.commandOptions));
  /*)*
   * @see https://redis.io/commands/sdiff
   */
  sdiff = (...args) => this.chain(new SDiffCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sdiffstore
   */
  sdiffstore = (...args) => this.chain(new SDiffStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/set
   */
  set = (key, value, opts) => this.chain(new SetCommand([key, value, opts], this.commandOptions));
  /**
   * @see https://redis.io/commands/setbit
   */
  setbit = (...args) => this.chain(new SetBitCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/setex
   */
  setex = (key, ttl, value) => this.chain(new SetExCommand([key, ttl, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/setnx
   */
  setnx = (key, value) => this.chain(new SetNxCommand([key, value], this.commandOptions));
  /**
   * @see https://redis.io/commands/setrange
   */
  setrange = (...args) => this.chain(new SetRangeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sinter
   */
  sinter = (...args) => this.chain(new SInterCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sintercard
   */
  sintercard = (...args) => this.chain(new SInterCardCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sinterstore
   */
  sinterstore = (...args) => this.chain(new SInterStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sismember
   */
  sismember = (key, member) => this.chain(new SIsMemberCommand([key, member], this.commandOptions));
  /**
   * @see https://redis.io/commands/smembers
   */
  smembers = (...args) => this.chain(new SMembersCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/smismember
   */
  smismember = (key, members) => this.chain(new SMIsMemberCommand([key, members], this.commandOptions));
  /**
   * @see https://redis.io/commands/smove
   */
  smove = (source, destination, member) => this.chain(new SMoveCommand([source, destination, member], this.commandOptions));
  /**
   * @see https://redis.io/commands/spop
   */
  spop = (...args) => this.chain(new SPopCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/srandmember
   */
  srandmember = (...args) => this.chain(new SRandMemberCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/srem
   */
  srem = (key, ...members) => this.chain(new SRemCommand([key, ...members], this.commandOptions));
  /**
   * @see https://redis.io/commands/sscan
   */
  sscan = (...args) => this.chain(new SScanCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/strlen
   */
  strlen = (...args) => this.chain(new StrLenCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sunion
   */
  sunion = (...args) => this.chain(new SUnionCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/sunionstore
   */
  sunionstore = (...args) => this.chain(new SUnionStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/time
   */
  time = () => this.chain(new TimeCommand(this.commandOptions));
  /**
   * @see https://redis.io/commands/touch
   */
  touch = (...args) => this.chain(new TouchCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/ttl
   */
  ttl = (...args) => this.chain(new TtlCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/type
   */
  type = (...args) => this.chain(new TypeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/unlink
   */
  unlink = (...args) => this.chain(new UnlinkCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zadd
   */
  zadd = (...args) => {
    if ("score" in args[1]) {
      return this.chain(
        new ZAddCommand([args[0], args[1], ...args.slice(2)], this.commandOptions)
      );
    }
    return this.chain(
      new ZAddCommand(
        [args[0], args[1], ...args.slice(2)],
        this.commandOptions
      )
    );
  };
  /**
   * @see https://redis.io/commands/xadd
   */
  xadd = (...args) => this.chain(new XAddCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xack
   */
  xack = (...args) => this.chain(new XAckCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xackdel
   */
  xackdel = (...args) => this.chain(new XAckDelCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xdel
   */
  xdel = (...args) => this.chain(new XDelCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xdelex
   */
  xdelex = (...args) => this.chain(new XDelExCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xgroup
   */
  xgroup = (...args) => this.chain(new XGroupCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xread
   */
  xread = (...args) => this.chain(new XReadCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xreadgroup
   */
  xreadgroup = (...args) => this.chain(new XReadGroupCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xinfo
   */
  xinfo = (...args) => this.chain(new XInfoCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xlen
   */
  xlen = (...args) => this.chain(new XLenCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xpending
   */
  xpending = (...args) => this.chain(new XPendingCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xclaim
   */
  xclaim = (...args) => this.chain(new XClaimCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xautoclaim
   */
  xautoclaim = (...args) => this.chain(new XAutoClaim(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xtrim
   */
  xtrim = (...args) => this.chain(new XTrimCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xrange
   */
  xrange = (...args) => this.chain(new XRangeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/xrevrange
   */
  xrevrange = (...args) => this.chain(new XRevRangeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zcard
   */
  zcard = (...args) => this.chain(new ZCardCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zcount
   */
  zcount = (...args) => this.chain(new ZCountCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zincrby
   */
  zincrby = (key, increment, member) => this.chain(new ZIncrByCommand([key, increment, member], this.commandOptions));
  /**
   * @see https://redis.io/commands/zinterstore
   */
  zinterstore = (...args) => this.chain(new ZInterStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zlexcount
   */
  zlexcount = (...args) => this.chain(new ZLexCountCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zmscore
   */
  zmscore = (...args) => this.chain(new ZMScoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zpopmax
   */
  zpopmax = (...args) => this.chain(new ZPopMaxCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zpopmin
   */
  zpopmin = (...args) => this.chain(new ZPopMinCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zrange
   */
  zrange = (...args) => this.chain(new ZRangeCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zrank
   */
  zrank = (key, member) => this.chain(new ZRankCommand([key, member], this.commandOptions));
  /**
   * @see https://redis.io/commands/zrem
   */
  zrem = (key, ...members) => this.chain(new ZRemCommand([key, ...members], this.commandOptions));
  /**
   * @see https://redis.io/commands/zremrangebylex
   */
  zremrangebylex = (...args) => this.chain(new ZRemRangeByLexCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zremrangebyrank
   */
  zremrangebyrank = (...args) => this.chain(new ZRemRangeByRankCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zremrangebyscore
   */
  zremrangebyscore = (...args) => this.chain(new ZRemRangeByScoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zrevrank
   */
  zrevrank = (key, member) => this.chain(new ZRevRankCommand([key, member], this.commandOptions));
  /**
   * @see https://redis.io/commands/zscan
   */
  zscan = (...args) => this.chain(new ZScanCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zscore
   */
  zscore = (key, member) => this.chain(new ZScoreCommand([key, member], this.commandOptions));
  /**
   * @see https://redis.io/commands/zunionstore
   */
  zunionstore = (...args) => this.chain(new ZUnionStoreCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/zunion
   */
  zunion = (...args) => this.chain(new ZUnionCommand(args, this.commandOptions));
  /**
   * @see https://redis.io/commands/?group=json
   */
  get json() {
    return {
      /**
       * @see https://redis.io/commands/json.arrappend
       */
      arrappend: (...args) => this.chain(new JsonArrAppendCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.arrindex
       */
      arrindex: (...args) => this.chain(new JsonArrIndexCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.arrinsert
       */
      arrinsert: (...args) => this.chain(new JsonArrInsertCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.arrlen
       */
      arrlen: (...args) => this.chain(new JsonArrLenCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.arrpop
       */
      arrpop: (...args) => this.chain(new JsonArrPopCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.arrtrim
       */
      arrtrim: (...args) => this.chain(new JsonArrTrimCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.clear
       */
      clear: (...args) => this.chain(new JsonClearCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.del
       */
      del: (...args) => this.chain(new JsonDelCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.forget
       */
      forget: (...args) => this.chain(new JsonForgetCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.get
       */
      get: (...args) => this.chain(new JsonGetCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.merge
       */
      merge: (...args) => this.chain(new JsonMergeCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.mget
       */
      mget: (...args) => this.chain(new JsonMGetCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.mset
       */
      mset: (...args) => this.chain(new JsonMSetCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.numincrby
       */
      numincrby: (...args) => this.chain(new JsonNumIncrByCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.nummultby
       */
      nummultby: (...args) => this.chain(new JsonNumMultByCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.objkeys
       */
      objkeys: (...args) => this.chain(new JsonObjKeysCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.objlen
       */
      objlen: (...args) => this.chain(new JsonObjLenCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.resp
       */
      resp: (...args) => this.chain(new JsonRespCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.set
       */
      set: (...args) => this.chain(new JsonSetCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.strappend
       */
      strappend: (...args) => this.chain(new JsonStrAppendCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.strlen
       */
      strlen: (...args) => this.chain(new JsonStrLenCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.toggle
       */
      toggle: (...args) => this.chain(new JsonToggleCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/commands/json.type
       */
      type: (...args) => this.chain(new JsonTypeCommand(args, this.commandOptions))
    };
  }
  get functions() {
    return {
      /**
       * @see https://redis.io/docs/latest/commands/function-load/
       */
      load: (...args) => this.chain(new FunctionLoadCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/docs/latest/commands/function-list/
       */
      list: (...args) => this.chain(new FunctionListCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/docs/latest/commands/function-delete/
       */
      delete: (...args) => this.chain(new FunctionDeleteCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/docs/latest/commands/function-flush/
       */
      flush: () => this.chain(new FunctionFlushCommand(this.commandOptions)),
      /**
       * @see https://redis.io/docs/latest/commands/function-stats/
       */
      stats: () => this.chain(new FunctionStatsCommand(this.commandOptions)),
      /**
       * @see https://redis.io/docs/latest/commands/fcall/
       */
      call: (...args) => this.chain(new FCallCommand(args, this.commandOptions)),
      /**
       * @see https://redis.io/docs/latest/commands/fcall_ro/
       */
      callRo: (...args) => this.chain(new FCallRoCommand(args, this.commandOptions))
    };
  }
};
var MAX_PIPELINE_SIZE = 1e3;
var READ_COMMANDS = /* @__PURE__ */ new Set([
  // String
  "get",
  "getrange",
  "mget",
  "strlen",
  // Bit
  "bitcount",
  "bitpos",
  "getbit",
  // Hash
  "hexists",
  "hget",
  "hgetall",
  "hkeys",
  "hlen",
  "hmget",
  "hrandfield",
  "hscan",
  "hstrlen",
  "httl",
  "hvals",
  "hexpiretime",
  "hpexpiretime",
  "hpttl",
  // List
  "lindex",
  "llen",
  "lpos",
  "lrange",
  // Set
  "scard",
  "sdiff",
  "sinter",
  "sintercard",
  "sismember",
  "smembers",
  "smismember",
  "srandmember",
  "sscan",
  "sunion",
  // Sorted set
  "zcard",
  "zcount",
  "zlexcount",
  "zmscore",
  "zrange",
  "zrank",
  "zrevrank",
  "zscan",
  "zscore",
  "zunion",
  // Key metadata
  "exists",
  "type",
  "ttl",
  "pttl",
  "randomkey",
  "touch",
  // HyperLogLog
  "pfcount",
  // Stream
  "xinfo",
  "xlen",
  "xpending",
  "xrange",
  "xread",
  "xrevrange",
  // Geo
  "geodist",
  "geohash",
  "geopos",
  "geosearch",
  // Script / eval
  "scriptExists",
  "evalRo",
  "evalshaRo",
  // Utility
  "dbsize",
  "echo",
  "ping",
  "time",
  "scan",
  "keys",
  // JSON namespace
  "arrindex",
  "arrlen",
  "objkeys",
  "objlen",
  "resp",
  // Functions namespace
  "list",
  "stats",
  "callRo"
]);
var EXCLUDE_COMMANDS = /* @__PURE__ */ new Set([
  "scan",
  "keys",
  "flushdb",
  "flushall",
  "dbsize",
  "hscan",
  "hgetall",
  "hkeys",
  "lrange",
  "sscan",
  "smembers",
  "xrange",
  "xrevrange",
  "zscan",
  "zrange",
  "exec"
]);
function createAutoPipelineProxy(_redis, namespace = "root") {
  const redis2 = _redis;
  if (!redis2.autoPipelineExecutor) {
    redis2.autoPipelineExecutor = new AutoPipelineExecutor(redis2);
  }
  return new Proxy(redis2, {
    get: (redis22, command) => {
      if (command === "pipelineCounter") {
        return redis22.autoPipelineExecutor.pipelineCounter;
      }
      if (namespace === "root" && command === "json") {
        return createAutoPipelineProxy(redis22, "json");
      }
      if (namespace === "root" && command === "functions") {
        return createAutoPipelineProxy(redis22, "functions");
      }
      if (namespace === "root") {
        const commandInRedisButNotPipeline = command in redis22 && !(command in redis22.autoPipelineExecutor.pipeline);
        const isCommandExcluded = EXCLUDE_COMMANDS.has(command);
        if (commandInRedisButNotPipeline || isCommandExcluded) {
          return redis22[command];
        }
      }
      const pipeline = redis22.autoPipelineExecutor.pipeline;
      const targetFunction = namespace === "json" ? pipeline.json[command] : namespace === "functions" ? pipeline.functions[command] : pipeline[command];
      const isFunction = typeof targetFunction === "function";
      if (isFunction) {
        return (...args) => {
          const commandMode = READ_COMMANDS.has(command) ? "read" : "write";
          return redis22.autoPipelineExecutor.withAutoPipeline(commandMode, (pipeline2) => {
            const targetFunction2 = namespace === "json" ? pipeline2.json[command] : namespace === "functions" ? pipeline2.functions[command] : pipeline2[command];
            targetFunction2(...args);
          });
        };
      }
      return targetFunction;
    }
  });
}
var AutoPipelineExecutor = class {
  pipelinePromises = /* @__PURE__ */ new WeakMap();
  activeReadPipeline = null;
  activeWritePipeline = null;
  readIndex = 0;
  writeIndex = 0;
  redis;
  pipeline;
  // only to make sure that proxy can work
  pipelineCounter = 0;
  // to keep track of how many times a pipeline was executed
  constructor(redis2) {
    this.redis = redis2;
    this.pipeline = redis2.pipeline();
  }
  async withAutoPipeline(commandMode, executeWithPipeline) {
    const isRead = commandMode === "read";
    const activePipeline = isRead ? this.activeReadPipeline : this.activeWritePipeline;
    const pipeline = activePipeline ?? this.redis.pipeline();
    if (!activePipeline) {
      if (isRead) {
        this.activeReadPipeline = pipeline;
        this.readIndex = 0;
      } else {
        this.activeWritePipeline = pipeline;
        this.writeIndex = 0;
      }
    }
    const index = isRead ? this.readIndex++ : this.writeIndex++;
    executeWithPipeline(pipeline);
    if (isRead && this.readIndex >= MAX_PIPELINE_SIZE) {
      this.activeReadPipeline = null;
    } else if (!isRead && this.writeIndex >= MAX_PIPELINE_SIZE) {
      this.activeWritePipeline = null;
    }
    const pipelineDone = this.deferExecution().then(() => {
      if (!this.pipelinePromises.has(pipeline)) {
        const pipelinePromise = pipeline.exec({ keepErrors: true });
        this.pipelineCounter += 1;
        this.pipelinePromises.set(pipeline, pipelinePromise);
        if (this.activeReadPipeline === pipeline) {
          this.activeReadPipeline = null;
        }
        if (this.activeWritePipeline === pipeline) {
          this.activeWritePipeline = null;
        }
      }
      return this.pipelinePromises.get(pipeline);
    });
    const results = await pipelineDone;
    const commandResult = results[index];
    if (commandResult.error) {
      throw new UpstashError(`Command failed: ${commandResult.error}`);
    }
    return commandResult.result;
  }
  async deferExecution() {
    await Promise.resolve();
    await Promise.resolve();
  }
};
var PSubscribeCommand = class extends Command {
  constructor(cmd, opts) {
    const sseHeaders = {
      Accept: "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    };
    super([], {
      ...opts,
      headers: sseHeaders,
      path: ["psubscribe", ...cmd],
      streamOptions: {
        isStreaming: true,
        onMessage: opts?.streamOptions?.onMessage,
        signal: opts?.streamOptions?.signal
      }
    });
  }
};
var Subscriber = class extends EventTarget {
  subscriptions;
  client;
  listeners;
  opts;
  constructor(client, channels, isPattern = false, opts) {
    super();
    this.client = client;
    this.subscriptions = /* @__PURE__ */ new Map();
    this.listeners = /* @__PURE__ */ new Map();
    this.opts = opts;
    for (const channel of channels) {
      if (isPattern) {
        this.subscribeToPattern(channel);
      } else {
        this.subscribeToChannel(channel);
      }
    }
  }
  subscribeToChannel(channel) {
    const controller = new AbortController();
    const command = new SubscribeCommand([channel], {
      streamOptions: {
        signal: controller.signal,
        onMessage: (data) => this.handleMessage(data, false)
      }
    });
    command.exec(this.client).catch((error) => {
      if (error.name !== "AbortError") {
        this.dispatchToListeners("error", error);
      }
    });
    this.subscriptions.set(channel, {
      command,
      controller,
      isPattern: false
    });
  }
  subscribeToPattern(pattern) {
    const controller = new AbortController();
    const command = new PSubscribeCommand([pattern], {
      streamOptions: {
        signal: controller.signal,
        onMessage: (data) => this.handleMessage(data, true)
      }
    });
    command.exec(this.client).catch((error) => {
      if (error.name !== "AbortError") {
        this.dispatchToListeners("error", error);
      }
    });
    this.subscriptions.set(pattern, {
      command,
      controller,
      isPattern: true
    });
  }
  handleMessage(data, isPattern) {
    const messageData = data.replace(/^data:\s*/, "");
    const firstCommaIndex = messageData.indexOf(",");
    const secondCommaIndex = messageData.indexOf(",", firstCommaIndex + 1);
    const thirdCommaIndex = isPattern ? messageData.indexOf(",", secondCommaIndex + 1) : -1;
    if (firstCommaIndex !== -1 && secondCommaIndex !== -1) {
      const type = messageData.slice(0, firstCommaIndex);
      if (isPattern && type === "pmessage" && thirdCommaIndex !== -1) {
        const pattern = messageData.slice(firstCommaIndex + 1, secondCommaIndex);
        const channel = messageData.slice(secondCommaIndex + 1, thirdCommaIndex);
        const messageStr = messageData.slice(thirdCommaIndex + 1);
        try {
          const message = this.opts?.automaticDeserialization === false ? messageStr : JSON.parse(messageStr);
          this.dispatchToListeners("pmessage", { pattern, channel, message });
          this.dispatchToListeners(`pmessage:${pattern}`, { pattern, channel, message });
        } catch (error) {
          this.dispatchToListeners("error", new Error(`Failed to parse message: ${error}`));
        }
      } else {
        const channel = messageData.slice(firstCommaIndex + 1, secondCommaIndex);
        const messageStr = messageData.slice(secondCommaIndex + 1);
        try {
          if (type === "subscribe" || type === "psubscribe" || type === "unsubscribe" || type === "punsubscribe") {
            const count = Number.parseInt(messageStr);
            this.dispatchToListeners(type, count);
          } else {
            const message = this.opts?.automaticDeserialization === false ? messageStr : parseWithTryCatch(messageStr);
            this.dispatchToListeners(type, { channel, message });
            this.dispatchToListeners(`${type}:${channel}`, { channel, message });
          }
        } catch (error) {
          this.dispatchToListeners("error", new Error(`Failed to parse message: ${error}`));
        }
      }
    }
  }
  dispatchToListeners(type, data) {
    const listeners = this.listeners.get(type);
    if (listeners) {
      for (const listener of listeners) {
        listener(data);
      }
    }
  }
  on(type, listener) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, /* @__PURE__ */ new Set());
    }
    this.listeners.get(type)?.add(listener);
  }
  removeAllListeners() {
    this.listeners.clear();
  }
  async unsubscribe(channels) {
    if (channels) {
      for (const channel of channels) {
        const subscription = this.subscriptions.get(channel);
        if (subscription) {
          try {
            subscription.controller.abort();
          } catch {
          }
          this.subscriptions.delete(channel);
        }
      }
    } else {
      for (const subscription of this.subscriptions.values()) {
        try {
          subscription.controller.abort();
        } catch {
        }
      }
      this.subscriptions.clear();
      this.removeAllListeners();
    }
  }
  getSubscribedChannels() {
    return [...this.subscriptions.keys()];
  }
};
var SubscribeCommand = class extends Command {
  constructor(cmd, opts) {
    const sseHeaders = {
      Accept: "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive"
    };
    super([], {
      ...opts,
      headers: sseHeaders,
      path: ["subscribe", ...cmd],
      streamOptions: {
        isStreaming: true,
        onMessage: opts?.streamOptions?.onMessage,
        signal: opts?.streamOptions?.signal
      }
    });
  }
};
var parseWithTryCatch = (str) => {
  try {
    return JSON.parse(str);
  } catch {
    return str;
  }
};
var Script = class {
  script;
  /**
   * @deprecated This property is initialized to an empty string and will be set in the init method
   * asynchronously. Do not use this property immidiately after the constructor.
   *
   * This property is only exposed for backwards compatibility and will be removed in the
   * future major release.
   */
  sha1;
  initPromise;
  redis;
  constructor(redis2, script) {
    this.redis = redis2;
    this.script = script;
    this.sha1 = "";
    void this.init(script);
  }
  /**
   * Initialize the script by computing its SHA-1 hash.
   */
  init(script) {
    if (!this.initPromise) {
      this.initPromise = this.digest(script).then((sha1) => {
        this.sha1 = sha1;
      });
    }
    return this.initPromise;
  }
  /**
   * Send an `EVAL` command to redis.
   */
  async eval(keys, args) {
    await this.init(this.script);
    return await this.redis.eval(this.script, keys, args);
  }
  /**
   * Calculates the sha1 hash of the script and then calls `EVALSHA`.
   */
  async evalsha(keys, args) {
    await this.init(this.script);
    return await this.redis.evalsha(this.sha1, keys, args);
  }
  /**
   * Optimistically try to run `EVALSHA` first.
   * If the script is not loaded in redis, it will fall back and try again with `EVAL`.
   *
   * Following calls will be able to use the cached script
   */
  async exec(keys, args) {
    await this.init(this.script);
    const res = await this.redis.evalsha(this.sha1, keys, args).catch(async (error) => {
      if (error instanceof Error && error.message.toLowerCase().includes("noscript")) {
        return await this.redis.eval(this.script, keys, args);
      }
      throw error;
    });
    return res;
  }
  /**
   * Compute the sha1 hash of the script and return its hex representation.
   */
  async digest(s) {
    const data = new TextEncoder().encode(s);
    const hashBuffer = await subtle.digest("SHA-1", data);
    const hashArray = [...new Uint8Array(hashBuffer)];
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  }
};
var ScriptRO = class {
  script;
  /**
   * @deprecated This property is initialized to an empty string and will be set in the init method
   * asynchronously. Do not use this property immidiately after the constructor.
   *
   * This property is only exposed for backwards compatibility and will be removed in the
   * future major release.
   */
  sha1;
  initPromise;
  redis;
  constructor(redis2, script) {
    this.redis = redis2;
    this.sha1 = "";
    this.script = script;
    void this.init(script);
  }
  init(script) {
    if (!this.initPromise) {
      this.initPromise = this.digest(script).then((sha1) => {
        this.sha1 = sha1;
      });
    }
    return this.initPromise;
  }
  /**
   * Send an `EVAL_RO` command to redis.
   */
  async evalRo(keys, args) {
    await this.init(this.script);
    return await this.redis.evalRo(this.script, keys, args);
  }
  /**
   * Calculates the sha1 hash of the script and then calls `EVALSHA_RO`.
   */
  async evalshaRo(keys, args) {
    await this.init(this.script);
    return await this.redis.evalshaRo(this.sha1, keys, args);
  }
  /**
   * Optimistically try to run `EVALSHA_RO` first.
   * If the script is not loaded in redis, it will fall back and try again with `EVAL_RO`.
   *
   * Following calls will be able to use the cached script
   */
  async exec(keys, args) {
    await this.init(this.script);
    const res = await this.redis.evalshaRo(this.sha1, keys, args).catch(async (error) => {
      if (error instanceof Error && error.message.toLowerCase().includes("noscript")) {
        return await this.redis.evalRo(this.script, keys, args);
      }
      throw error;
    });
    return res;
  }
  /**
   * Compute the sha1 hash of the script and return its hex representation.
   */
  async digest(s) {
    const data = new TextEncoder().encode(s);
    const hashBuffer = await subtle.digest("SHA-1", data);
    const hashArray = [...new Uint8Array(hashBuffer)];
    return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  }
};
var Redis = class {
  client;
  opts;
  enableTelemetry;
  enableAutoPipelining;
  /**
   * Create a new redis client
   *
   * @example
   * ```typescript
   * const redis = new Redis({
   *  url: "<UPSTASH_REDIS_REST_URL>",
   *  token: "<UPSTASH_REDIS_REST_TOKEN>",
   * });
   * ```
   */
  constructor(client, opts) {
    this.client = client;
    this.opts = opts;
    this.enableTelemetry = opts?.enableTelemetry ?? true;
    if (opts?.readYourWrites === false) {
      this.client.readYourWrites = false;
    }
    this.enableAutoPipelining = opts?.enableAutoPipelining ?? true;
  }
  get readYourWritesSyncToken() {
    return this.client.upstashSyncToken;
  }
  set readYourWritesSyncToken(session) {
    this.client.upstashSyncToken = session;
  }
  get json() {
    return {
      /**
       * @see https://redis.io/commands/json.arrappend
       */
      arrappend: (...args) => new JsonArrAppendCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.arrindex
       */
      arrindex: (...args) => new JsonArrIndexCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.arrinsert
       */
      arrinsert: (...args) => new JsonArrInsertCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.arrlen
       */
      arrlen: (...args) => new JsonArrLenCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.arrpop
       */
      arrpop: (...args) => new JsonArrPopCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.arrtrim
       */
      arrtrim: (...args) => new JsonArrTrimCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.clear
       */
      clear: (...args) => new JsonClearCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.del
       */
      del: (...args) => new JsonDelCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.forget
       */
      forget: (...args) => new JsonForgetCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.get
       */
      get: (...args) => new JsonGetCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.merge
       */
      merge: (...args) => new JsonMergeCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.mget
       */
      mget: (...args) => new JsonMGetCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.mset
       */
      mset: (...args) => new JsonMSetCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.numincrby
       */
      numincrby: (...args) => new JsonNumIncrByCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.nummultby
       */
      nummultby: (...args) => new JsonNumMultByCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.objkeys
       */
      objkeys: (...args) => new JsonObjKeysCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.objlen
       */
      objlen: (...args) => new JsonObjLenCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.resp
       */
      resp: (...args) => new JsonRespCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.set
       */
      set: (...args) => new JsonSetCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.strappend
       */
      strappend: (...args) => new JsonStrAppendCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.strlen
       */
      strlen: (...args) => new JsonStrLenCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.toggle
       */
      toggle: (...args) => new JsonToggleCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/commands/json.type
       */
      type: (...args) => new JsonTypeCommand(args, this.opts).exec(this.client)
    };
  }
  get functions() {
    return {
      /**
       * @see https://redis.io/docs/latest/commands/function-load/
       */
      load: (...args) => new FunctionLoadCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/docs/latest/commands/function-list/
       */
      list: (...args) => new FunctionListCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/docs/latest/commands/function-delete/
       */
      delete: (...args) => new FunctionDeleteCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/docs/latest/commands/function-flush/
       */
      flush: () => new FunctionFlushCommand(this.opts).exec(this.client),
      /**
       * @see https://redis.io/docs/latest/commands/function-stats/
       *
       * Note: `running_script` field is not supported and therefore not included in the type.
       */
      stats: () => new FunctionStatsCommand(this.opts).exec(this.client),
      /**
       * @see https://redis.io/docs/latest/commands/fcall/
       */
      call: (...args) => new FCallCommand(args, this.opts).exec(this.client),
      /**
       * @see https://redis.io/docs/latest/commands/fcall_ro/
       */
      callRo: (...args) => new FCallRoCommand(args, this.opts).exec(this.client)
    };
  }
  /**
   * Wrap a new middleware around the HTTP client.
   */
  use = (middleware) => {
    const makeRequest = this.client.request.bind(this.client);
    this.client.request = (req) => middleware(req, makeRequest);
  };
  /**
   * Technically this is not private, we can hide it from intellisense by doing this
   */
  addTelemetry = (telemetry) => {
    if (!this.enableTelemetry) {
      return;
    }
    try {
      this.client.mergeTelemetry(telemetry);
    } catch {
    }
  };
  /**
   * Creates a new script.
   *
   * Scripts offer the ability to optimistically try to execute a script without having to send the
   * entire script to the server. If the script is loaded on the server, it tries again by sending
   * the entire script. Afterwards, the script is cached on the server.
   *
   * @param script - The script to create
   * @param opts - Optional options to pass to the script `{ readonly?: boolean }`
   * @returns A new script
   *
   * @example
   * ```ts
   * const redis = new Redis({...})
   *
   * const script = redis.createScript<string>("return ARGV[1];")
   * const arg1 = await script.eval([], ["Hello World"])
   * expect(arg1, "Hello World")
   * ```
   * @example
   * ```ts
   * const redis = new Redis({...})
   *
   * const script = redis.createScript<string>("return ARGV[1];", { readonly: true })
   * const arg1 = await script.evalRo([], ["Hello World"])
   * expect(arg1, "Hello World")
   * ```
   */
  createScript(script, opts) {
    return opts?.readonly ? new ScriptRO(this, script) : new Script(this, script);
  }
  get search() {
    return {
      createIndex: (params) => {
        return createIndex(this.client, params);
      },
      index: (params) => {
        return initIndex(this.client, params);
      },
      alias: {
        list: () => {
          return listAliases(this.client);
        },
        add: ({ indexName, alias }) => {
          return addAlias(this.client, { indexName, alias });
        },
        delete: ({ alias }) => {
          return delAlias(this.client, { alias });
        }
      }
    };
  }
  /**
   * Create a new pipeline that allows you to send requests in bulk.
   *
   * @see {@link Pipeline}
   */
  pipeline = () => new Pipeline({
    client: this.client,
    commandOptions: this.opts,
    multiExec: false
  });
  autoPipeline = () => {
    return createAutoPipelineProxy(this);
  };
  /**
   * Create a new transaction to allow executing multiple steps atomically.
   *
   * All the commands in a transaction are serialized and executed sequentially. A request sent by
   * another client will never be served in the middle of the execution of a Redis Transaction. This
   * guarantees that the commands are executed as a single isolated operation.
   *
   * @see {@link Pipeline}
   */
  multi = () => new Pipeline({
    client: this.client,
    commandOptions: this.opts,
    multiExec: true
  });
  /**
   * Returns an instance that can be used to execute `BITFIELD` commands on one key.
   *
   * @example
   * ```typescript
   * redis.set("mykey", 0);
   * const result = await redis.bitfield("mykey")
   *   .set("u4", 0, 16)
   *   .incr("u4", "#1", 1)
   *   .exec();
   * console.log(result); // [0, 1]
   * ```
   *
   * @see https://redis.io/commands/bitfield
   */
  bitfield = (...args) => new BitFieldCommand(args, this.client, this.opts);
  /**
   * @see https://redis.io/commands/append
   */
  append = (...args) => new AppendCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/bitcount
   */
  bitcount = (...args) => new BitCountCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/bitop
   */
  bitop = (op, destinationKey, sourceKey, ...sourceKeys) => new BitOpCommand([op, destinationKey, sourceKey, ...sourceKeys], this.opts).exec(
    this.client
  );
  /**
   * @see https://redis.io/commands/bitpos
   */
  bitpos = (...args) => new BitPosCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/client-setinfo
   */
  clientSetinfo = (...args) => new ClientSetInfoCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/copy
   */
  copy = (...args) => new CopyCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/dbsize
   */
  dbsize = () => new DBSizeCommand(this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/decr
   */
  decr = (...args) => new DecrCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/decrby
   */
  decrby = (...args) => new DecrByCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/del
   */
  del = (...args) => new DelCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/echo
   */
  echo = (...args) => new EchoCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/eval_ro
   */
  evalRo = (...args) => new EvalROCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/eval
   */
  eval = (...args) => new EvalCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/evalsha_ro
   */
  evalshaRo = (...args) => new EvalshaROCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/evalsha
   */
  evalsha = (...args) => new EvalshaCommand(args, this.opts).exec(this.client);
  /**
   * Generic method to execute any Redis command.
   */
  exec = (args) => new ExecCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/exists
   */
  exists = (...args) => new ExistsCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/expire
   */
  expire = (...args) => new ExpireCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/expireat
   */
  expireat = (...args) => new ExpireAtCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/flushall
   */
  flushall = (args) => new FlushAllCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/flushdb
   */
  flushdb = (...args) => new FlushDBCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/geoadd
   */
  geoadd = (...args) => new GeoAddCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/geopos
   */
  geopos = (...args) => new GeoPosCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/geodist
   */
  geodist = (...args) => new GeoDistCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/geohash
   */
  geohash = (...args) => new GeoHashCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/geosearch
   */
  geosearch = (...args) => new GeoSearchCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/geosearchstore
   */
  geosearchstore = (...args) => new GeoSearchStoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/get
   */
  get = (...args) => new GetCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/getbit
   */
  getbit = (...args) => new GetBitCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/getdel
   */
  getdel = (...args) => new GetDelCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/getex
   */
  getex = (...args) => new GetExCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/getrange
   */
  getrange = (...args) => new GetRangeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/getset
   */
  getset = (key, value) => new GetSetCommand([key, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hdel
   */
  hdel = (...args) => new HDelCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hexists
   */
  hexists = (...args) => new HExistsCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hexpire
   */
  hexpire = (...args) => new HExpireCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hexpireat
   */
  hexpireat = (...args) => new HExpireAtCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hexpiretime
   */
  hexpiretime = (...args) => new HExpireTimeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/httl
   */
  httl = (...args) => new HTtlCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hpexpire
   */
  hpexpire = (...args) => new HPExpireCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hpexpireat
   */
  hpexpireat = (...args) => new HPExpireAtCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hpexpiretime
   */
  hpexpiretime = (...args) => new HPExpireTimeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hpttl
   */
  hpttl = (...args) => new HPTtlCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hpersist
   */
  hpersist = (...args) => new HPersistCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hget
   */
  hget = (...args) => new HGetCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hgetall
   */
  hgetall = (...args) => new HGetAllCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hgetdel
   */
  hgetdel = (...args) => new HGetDelCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hgetex
   */
  hgetex = (...args) => new HGetExCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hincrby
   */
  hincrby = (...args) => new HIncrByCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hincrbyfloat
   */
  hincrbyfloat = (...args) => new HIncrByFloatCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hkeys
   */
  hkeys = (...args) => new HKeysCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hlen
   */
  hlen = (...args) => new HLenCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hmget
   */
  hmget = (...args) => new HMGetCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hmset
   */
  hmset = (key, kv) => new HMSetCommand([key, kv], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hrandfield
   */
  hrandfield = (key, count, withValues) => new HRandFieldCommand([key, count, withValues], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hscan
   */
  hscan = (...args) => new HScanCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hset
   */
  hset = (key, kv) => new HSetCommand([key, kv], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hsetex
   */
  hsetex = (...args) => new HSetExCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hsetnx
   */
  hsetnx = (key, field, value) => new HSetNXCommand([key, field, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hstrlen
   */
  hstrlen = (...args) => new HStrLenCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/hvals
   */
  hvals = (...args) => new HValsCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/incr
   */
  incr = (...args) => new IncrCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/incrby
   */
  incrby = (...args) => new IncrByCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/incrbyfloat
   */
  incrbyfloat = (...args) => new IncrByFloatCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/keys
   */
  keys = (...args) => new KeysCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lindex
   */
  lindex = (...args) => new LIndexCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/linsert
   */
  linsert = (key, direction, pivot, value) => new LInsertCommand([key, direction, pivot, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/llen
   */
  llen = (...args) => new LLenCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lmove
   */
  lmove = (...args) => new LMoveCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lpop
   */
  lpop = (...args) => new LPopCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lmpop
   */
  lmpop = (...args) => new LmPopCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lpos
   */
  lpos = (...args) => new LPosCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lpush
   */
  lpush = (key, ...elements) => new LPushCommand([key, ...elements], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lpushx
   */
  lpushx = (key, ...elements) => new LPushXCommand([key, ...elements], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lrange
   */
  lrange = (...args) => new LRangeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lrem
   */
  lrem = (key, count, value) => new LRemCommand([key, count, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/lset
   */
  lset = (key, index, value) => new LSetCommand([key, index, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/ltrim
   */
  ltrim = (...args) => new LTrimCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/mget
   */
  mget = (...args) => new MGetCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/mset
   */
  mset = (kv) => new MSetCommand([kv], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/msetnx
   */
  msetnx = (kv) => new MSetNXCommand([kv], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/persist
   */
  persist = (...args) => new PersistCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/pexpire
   */
  pexpire = (...args) => new PExpireCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/pexpireat
   */
  pexpireat = (...args) => new PExpireAtCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/pfadd
   */
  pfadd = (...args) => new PfAddCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/pfcount
   */
  pfcount = (...args) => new PfCountCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/pfmerge
   */
  pfmerge = (...args) => new PfMergeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/ping
   */
  ping = (args) => new PingCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/psetex
   */
  psetex = (key, ttl, value) => new PSetEXCommand([key, ttl, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/psubscribe
   */
  psubscribe = (patterns) => {
    const patternArray = Array.isArray(patterns) ? patterns : [patterns];
    return new Subscriber(this.client, patternArray, true, this.opts);
  };
  /**
   * @see https://redis.io/commands/pttl
   */
  pttl = (...args) => new PTtlCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/publish
   */
  publish = (...args) => new PublishCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/randomkey
   */
  randomkey = () => new RandomKeyCommand().exec(this.client);
  /**
   * @see https://redis.io/commands/rename
   */
  rename = (...args) => new RenameCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/renamenx
   */
  renamenx = (...args) => new RenameNXCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/rpop
   */
  rpop = (...args) => new RPopCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/rpush
   */
  rpush = (key, ...elements) => new RPushCommand([key, ...elements], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/rpushx
   */
  rpushx = (key, ...elements) => new RPushXCommand([key, ...elements], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sadd
   */
  sadd = (key, member, ...members) => new SAddCommand([key, member, ...members], this.opts).exec(this.client);
  scan(cursor, opts) {
    return new ScanCommand([cursor, opts], this.opts).exec(this.client);
  }
  /**
   * @see https://redis.io/commands/scard
   */
  scard = (...args) => new SCardCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/script-exists
   */
  scriptExists = (...args) => new ScriptExistsCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/script-flush
   */
  scriptFlush = (...args) => new ScriptFlushCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/script-load
   */
  scriptLoad = (...args) => new ScriptLoadCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sdiff
   */
  sdiff = (...args) => new SDiffCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sdiffstore
   */
  sdiffstore = (...args) => new SDiffStoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/set
   */
  set = (key, value, opts) => new SetCommand([key, value, opts], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/setbit
   */
  setbit = (...args) => new SetBitCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/setex
   */
  setex = (key, ttl, value) => new SetExCommand([key, ttl, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/setnx
   */
  setnx = (key, value) => new SetNxCommand([key, value], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/setrange
   */
  setrange = (...args) => new SetRangeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sinter
   */
  sinter = (...args) => new SInterCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sintercard
   */
  sintercard = (...args) => new SInterCardCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sinterstore
   */
  sinterstore = (...args) => new SInterStoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sismember
   */
  sismember = (key, member) => new SIsMemberCommand([key, member], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/smismember
   */
  smismember = (key, members) => new SMIsMemberCommand([key, members], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/smembers
   */
  smembers = (...args) => new SMembersCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/smove
   */
  smove = (source, destination, member) => new SMoveCommand([source, destination, member], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/spop
   */
  spop = (...args) => new SPopCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/srandmember
   */
  srandmember = (...args) => new SRandMemberCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/srem
   */
  srem = (key, ...members) => new SRemCommand([key, ...members], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sscan
   */
  sscan = (...args) => new SScanCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/strlen
   */
  strlen = (...args) => new StrLenCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/subscribe
   */
  subscribe = (channels) => {
    const channelArray = Array.isArray(channels) ? channels : [channels];
    return new Subscriber(this.client, channelArray, false, this.opts);
  };
  /**
   * @see https://redis.io/commands/sunion
   */
  sunion = (...args) => new SUnionCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/sunionstore
   */
  sunionstore = (...args) => new SUnionStoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/time
   */
  time = () => new TimeCommand().exec(this.client);
  /**
   * @see https://redis.io/commands/touch
   */
  touch = (...args) => new TouchCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/ttl
   */
  ttl = (...args) => new TtlCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/type
   */
  type = (...args) => new TypeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/unlink
   */
  unlink = (...args) => new UnlinkCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xadd
   */
  xadd = (...args) => new XAddCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xack
   */
  xack = (...args) => new XAckCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xackdel
   */
  xackdel = (...args) => new XAckDelCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xdel
   */
  xdel = (...args) => new XDelCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xdelex
   */
  xdelex = (...args) => new XDelExCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xgroup
   */
  xgroup = (...args) => new XGroupCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xread
   */
  xread = (...args) => new XReadCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xreadgroup
   */
  xreadgroup = (...args) => new XReadGroupCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xinfo
   */
  xinfo = (...args) => new XInfoCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xlen
   */
  xlen = (...args) => new XLenCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xpending
   */
  xpending = (...args) => new XPendingCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xclaim
   */
  xclaim = (...args) => new XClaimCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xautoclaim
   */
  xautoclaim = (...args) => new XAutoClaim(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xtrim
   */
  xtrim = (...args) => new XTrimCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xrange
   */
  xrange = (...args) => new XRangeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/xrevrange
   */
  xrevrange = (...args) => new XRevRangeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zadd
   */
  zadd = (...args) => {
    if ("score" in args[1]) {
      return new ZAddCommand([args[0], args[1], ...args.slice(2)], this.opts).exec(
        this.client
      );
    }
    return new ZAddCommand(
      [args[0], args[1], ...args.slice(2)],
      this.opts
    ).exec(this.client);
  };
  /**
   * @see https://redis.io/commands/zcard
   */
  zcard = (...args) => new ZCardCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zcount
   */
  zcount = (...args) => new ZCountCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zdiffstore
   */
  zdiffstore = (...args) => new ZDiffStoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zincrby
   */
  zincrby = (key, increment, member) => new ZIncrByCommand([key, increment, member], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zinterstore
   */
  zinterstore = (...args) => new ZInterStoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zlexcount
   */
  zlexcount = (...args) => new ZLexCountCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zmscore
   */
  zmscore = (...args) => new ZMScoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zpopmax
   */
  zpopmax = (...args) => new ZPopMaxCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zpopmin
   */
  zpopmin = (...args) => new ZPopMinCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zrange
   */
  zrange = (...args) => new ZRangeCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zrank
   */
  zrank = (key, member) => new ZRankCommand([key, member], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zrem
   */
  zrem = (key, ...members) => new ZRemCommand([key, ...members], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zremrangebylex
   */
  zremrangebylex = (...args) => new ZRemRangeByLexCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zremrangebyrank
   */
  zremrangebyrank = (...args) => new ZRemRangeByRankCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zremrangebyscore
   */
  zremrangebyscore = (...args) => new ZRemRangeByScoreCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zrevrank
   */
  zrevrank = (key, member) => new ZRevRankCommand([key, member], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zscan
   */
  zscan = (...args) => new ZScanCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zscore
   */
  zscore = (key, member) => new ZScoreCommand([key, member], this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zunion
   */
  zunion = (...args) => new ZUnionCommand(args, this.opts).exec(this.client);
  /**
   * @see https://redis.io/commands/zunionstore
   */
  zunionstore = (...args) => new ZUnionStoreCommand(args, this.opts).exec(this.client);
};
var VERSION = "v1.38.0";
var Redis2 = class _Redis extends Redis {
  /**
   * Create a new redis client
   *
   * @example
   * ```typescript
   * const redis = new Redis({
   *  url: "<UPSTASH_REDIS_REST_URL>",
   *  token: "<UPSTASH_REDIS_REST_TOKEN>",
   * });
   * ```
   */
  constructor(config, env) {
    if (!config.url) {
      console.warn(
        `[Upstash Redis] The 'url' property is missing or undefined in your Redis config.`
      );
    } else if (config.url.startsWith(" ") || config.url.endsWith(" ") || /\r|\n/.test(config.url)) {
      console.warn(
        "[Upstash Redis] The redis url contains whitespace or newline, which can cause errors!"
      );
    }
    if (!config.token) {
      console.warn(
        `[Upstash Redis] The 'token' property is missing or undefined in your Redis config.`
      );
    } else if (config.token.startsWith(" ") || config.token.endsWith(" ") || /\r|\n/.test(config.token)) {
      console.warn(
        "[Upstash Redis] The redis token contains whitespace or newline, which can cause errors!"
      );
    }
    const client = new HttpClient({
      retry: config.retry,
      baseUrl: config.url,
      headers: { authorization: `Bearer ${config.token}` },
      responseEncoding: config.responseEncoding,
      signal: config.signal,
      keepAlive: config.keepAlive,
      readYourWrites: config.readYourWrites
    });
    super(client, {
      enableTelemetry: config.enableTelemetry ?? !env?.UPSTASH_DISABLE_TELEMETRY,
      automaticDeserialization: config.automaticDeserialization,
      latencyLogging: config.latencyLogging,
      enableAutoPipelining: config.enableAutoPipelining
    });
    this.addTelemetry({
      platform: "cloudflare",
      sdk: `@upstash/redis@${VERSION}`
    });
    if (this.enableAutoPipelining) {
      return this.autoPipeline();
    }
  }
  /*
   * Create a new Upstash Redis instance from environment variables on cloudflare.
   *
   * This tries to load `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from
   * the global namespace
   *
   * If you are using a module worker, please pass in the `env` object.
   * ```ts
   * const redis = Redis.fromEnv(env)
   * ```
   */
  static fromEnv(env, opts) {
    const url = env?.UPSTASH_REDIS_REST_URL ?? // @ts-expect-error These will be defined by cloudflare
    (typeof UPSTASH_REDIS_REST_URL === "string" ? (
      // @ts-expect-error These will be defined by cloudflare
      UPSTASH_REDIS_REST_URL
    ) : void 0);
    const token = env?.UPSTASH_REDIS_REST_TOKEN ?? // @ts-expect-error These will be defined by cloudflare
    (typeof UPSTASH_REDIS_REST_TOKEN === "string" ? (
      // @ts-expect-error These will be defined by cloudflare
      UPSTASH_REDIS_REST_TOKEN
    ) : void 0);
    const messageInfo = !url && !token ? "Unable to find environment variables: `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`" : url ? token ? void 0 : "Unable to find environment variable: `UPSTASH_REDIS_REST_TOKEN`" : "Unable to find environment variable: `UPSTASH_REDIS_REST_URL`";
    if (messageInfo) {
      console.warn(
        `[Upstash Redis] ${messageInfo}. Please add it via \`wrangler secret put ${url ? "UPSTASH_REDIS_REST_TOKEN" : "UPSTASH_REDIS_REST_URL"}\` and provide it as an argument to the \`Redis.fromEnv\` function`
      );
    }
    return new _Redis({ ...opts, url, token }, env);
  }
};
const logger = {
  metric: (values) => {
    console.log(`_metric:${JSON.stringify(values)}`);
  },
  log: console.log,
  debug: (message) => {
    if (Resource.App.stage === "production") return;
    console.debug(message);
  }
};
class AuthError extends Error {
}
class CreditsError extends Error {
}
class MonthlyLimitError extends Error {
}
class UserLimitError extends Error {
}
class ModelError extends Error {
}
class RegionError extends Error {
}
class DataPolicyError extends Error {
}
class LimitError extends Error {
  retryAfter;
  constructor(message, retryAfter) {
    super(message);
    this.retryAfter = retryAfter;
  }
}
class RateLimitError extends LimitError {
}
class FreeUsageLimitError extends LimitError {
}
class BlackUsageLimitError extends LimitError {
}
class GoUsageLimitError extends LimitError {
  workspace;
  limitName;
  constructor(message, workspace, limitName, retryAfter) {
    super(message, retryAfter);
    this.workspace = workspace;
    this.limitName = limitName;
  }
}
const anthropicHelper = ({
  reqModel,
  providerModel
}) => {
  const isBedrockModelArn = providerModel.startsWith("arn:aws:bedrock:");
  const isBedrockModelID = providerModel.startsWith("global.anthropic.");
  const isBedrock = isBedrockModelArn || isBedrockModelID;
  const isDatabricks = providerModel.startsWith("databricks-claude-");
  const supports1m = reqModel.includes("sonnet") || reqModel.includes("opus-4-6");
  return {
    format: "anthropic",
    modifyUrl: (providerApi, isStream) => isBedrock ? `${providerApi}/model/${isBedrockModelArn ? encodeURIComponent(providerModel) : providerModel}/${isStream ? "invoke-with-response-stream" : "invoke"}` : providerApi + "/messages",
    modifyHeaders: (headers, apiKey, _stickyId) => {
      if (isBedrock || isDatabricks) {
        headers.set("Authorization", `Bearer ${apiKey}`);
      } else {
        headers.set("x-api-key", apiKey);
        headers.set("anthropic-version", headers.get("anthropic-version") ?? "2023-06-01");
        if (supports1m) {
          headers.set("anthropic-beta", "context-1m-2025-08-07");
        }
      }
    },
    modifyBody: (body) => ({
      ...body,
      ...isBedrock ? {
        anthropic_version: "bedrock-2023-05-31",
        anthropic_beta: supports1m ? ["context-1m-2025-08-07"] : void 0,
        model: void 0,
        stream: void 0
      } : isDatabricks ? {
        anthropic_version: "bedrock-2023-05-31",
        anthropic_beta: supports1m ? ["context-1m-2025-08-07"] : void 0
      } : {}
    }),
    createBinaryStreamDecoder: () => {
      if (!isBedrock) return void 0;
      const decoder = new TextDecoder();
      const encoder = new TextEncoder();
      const codec = new EventStreamCodec(toUtf8, fromUtf8);
      let buffer = new Uint8Array(0);
      return (value) => {
        const newBuffer = new Uint8Array(buffer.length + value.length);
        newBuffer.set(buffer);
        newBuffer.set(value, buffer.length);
        buffer = newBuffer;
        const messages = [];
        while (buffer.length >= 4) {
          const totalLength = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength).getUint32(0, false);
          if (buffer.length < totalLength) break;
          try {
            const subView = buffer.subarray(0, totalLength);
            const decoded = codec.decode(subView);
            buffer = buffer.slice(totalLength);
            if (decoded.headers[":message-type"]?.value === "event") {
              const data = decoder.decode(decoded.body, {
                stream: true
              });
              const parsedDataResult = JSON.parse(data);
              delete parsedDataResult.p;
              const binary = atob(parsedDataResult.bytes);
              const uint8 = Uint8Array.from(binary, (c) => c.charCodeAt(0));
              const bytes = decoder.decode(uint8);
              const eventName = JSON.parse(bytes).type;
              messages.push([`event: ${eventName}`, "\n", `data: ${bytes}`, "\n\n"].join(""));
            }
          } catch (e) {
            console.log("@@@EE@@@");
            console.log(e);
            break;
          }
        }
        return encoder.encode(messages.join(""));
      };
    },
    createUsageParser: () => {
      let usage;
      return {
        parse: (chunk) => {
          const data = chunk.split("\n")[1];
          if (!data.startsWith("data:")) return;
          let json;
          try {
            json = JSON.parse(data.replace(/^data:\s*/, ""));
          } catch {
            return;
          }
          const usageUpdate = json.usage ?? json.message?.usage;
          if (!usageUpdate) return;
          usage = {
            ...usage,
            ...usageUpdate,
            cache_creation: {
              ...usage?.cache_creation,
              ...usageUpdate.cache_creation
            },
            server_tool_use: {
              ...usage?.server_tool_use,
              ...usageUpdate.server_tool_use
            }
          };
        },
        retrieve: () => usage
      };
    },
    extractUsage: (response) => response.usage,
    normalizeUsage: (usage) => ({
      inputTokens: usage.input_tokens ?? 0,
      outputTokens: usage.output_tokens ?? 0,
      reasoningTokens: void 0,
      cacheReadTokens: usage.cache_read_input_tokens ?? void 0,
      cacheWrite5mTokens: usage.cache_creation?.ephemeral_5m_input_tokens ?? usage.cache_creation_input_tokens ?? void 0,
      cacheWrite1hTokens: usage.cache_creation?.ephemeral_1h_input_tokens ?? void 0
    })
  };
};
function fromAnthropicRequest(body) {
  if (!body || typeof body !== "object") return body;
  const msgs = [];
  const sys = Array.isArray(body.system) ? body.system : void 0;
  if (sys && sys.length > 0) {
    for (const s of sys) {
      if (!s) continue;
      if (s.type !== "text") continue;
      if (typeof s.text !== "string") continue;
      if (s.text.length === 0) continue;
      msgs.push({
        role: "system",
        content: s.text
      });
    }
  }
  const toImg = (src) => {
    if (!src || typeof src !== "object") return void 0;
    if (src.type === "url" && typeof src.url === "string") return {
      type: "image_url",
      image_url: {
        url: src.url
      }
    };
    if (src.type === "base64" && typeof src.media_type === "string" && typeof src.data === "string") return {
      type: "image_url",
      image_url: {
        url: `data:${src.media_type};base64,${src.data}`
      }
    };
    return void 0;
  };
  const inMsgs = Array.isArray(body.messages) ? body.messages : [];
  for (const m of inMsgs) {
    if (!m || !m.role) continue;
    if (m.role === "user") {
      const partsIn = Array.isArray(m.content) ? m.content : [];
      const partsOut = [];
      for (const p of partsIn) {
        if (!p || !p.type) continue;
        if (p.type === "text" && typeof p.text === "string") partsOut.push({
          type: "text",
          text: p.text
        });
        if (p.type === "image") {
          const ip = toImg(p.source);
          if (ip) partsOut.push(ip);
        }
        if (p.type === "tool_result") {
          const id = p.tool_use_id;
          const content = typeof p.content === "string" ? p.content : JSON.stringify(p.content);
          msgs.push({
            role: "tool",
            tool_call_id: id,
            content
          });
        }
      }
      if (partsOut.length > 0) {
        if (partsOut.length === 1 && partsOut[0].type === "text") msgs.push({
          role: "user",
          content: partsOut[0].text
        });
        else msgs.push({
          role: "user",
          content: partsOut
        });
      }
      continue;
    }
    if (m.role === "assistant") {
      const partsIn = Array.isArray(m.content) ? m.content : [];
      const texts = [];
      const tcs = [];
      for (const p of partsIn) {
        if (!p || !p.type) continue;
        if (p.type === "text" && typeof p.text === "string") texts.push(p.text);
        if (p.type === "tool_use") {
          const name = p.name;
          const id = p.id;
          const inp = p.input;
          const input = (() => {
            if (typeof inp === "string") return inp;
            try {
              return JSON.stringify(inp ?? {});
            } catch {
              return String(inp ?? "");
            }
          })();
          tcs.push({
            id,
            type: "function",
            function: {
              name,
              arguments: input
            }
          });
        }
      }
      const out = {
        role: "assistant",
        content: texts.join("")
      };
      if (tcs.length > 0) out.tool_calls = tcs;
      msgs.push(out);
      continue;
    }
  }
  const tools = Array.isArray(body.tools) ? body.tools.filter((t) => t && typeof t === "object" && "input_schema" in t).map((t) => ({
    type: "function",
    function: {
      name: t.name,
      description: t.description,
      parameters: t.input_schema
    }
  })) : void 0;
  const tcin = body.tool_choice;
  const tc = (() => {
    if (!tcin) return void 0;
    if (tcin.type === "auto") return "auto";
    if (tcin.type === "any") return "required";
    if (tcin.type === "tool" && typeof tcin.name === "string") return {
      type: "function",
      function: {
        name: tcin.name
      }
    };
    return void 0;
  })();
  const stop = (() => {
    const v = body.stop_sequences;
    if (!v) return void 0;
    if (Array.isArray(v)) return v.length === 1 ? v[0] : v;
    if (typeof v === "string") return v;
    return void 0;
  })();
  return {
    model: body.model,
    max_tokens: body.max_tokens,
    temperature: body.temperature,
    top_p: body.top_p,
    stop,
    messages: msgs,
    stream: !!body.stream,
    tools,
    tool_choice: tc
  };
}
function toAnthropicRequest(body) {
  if (!body || typeof body !== "object") return body;
  const sysIn = Array.isArray(body.messages) ? body.messages.filter((m) => m && m.role === "system") : [];
  let ccCount = 0;
  const cc = () => {
    ccCount++;
    return ccCount <= 4 ? {
      cache_control: {
        type: "ephemeral"
      }
    } : {};
  };
  const system = sysIn.filter((m) => typeof m.content === "string" && m.content.length > 0).map((m) => ({
    type: "text",
    text: m.content,
    ...cc()
  }));
  const msgsIn = Array.isArray(body.messages) ? body.messages : [];
  const msgsOut = [];
  const toSrc = (p) => {
    if (!p || typeof p !== "object") return void 0;
    if (p.type === "image_url" && p.image_url) {
      const u = p.image_url.url ?? p.image_url;
      if (typeof u === "string" && u.startsWith("data:")) {
        const m = u.match(/^data:([^;]+);base64,(.*)$/);
        if (m) return {
          type: "base64",
          media_type: m[1],
          data: m[2]
        };
      }
      if (typeof u === "string") return {
        type: "url",
        url: u
      };
    }
    return void 0;
  };
  for (const m of msgsIn) {
    if (!m || !m.role) continue;
    if (m.role === "user") {
      if (typeof m.content === "string") {
        msgsOut.push({
          role: "user",
          content: [{
            type: "text",
            text: m.content,
            ...cc()
          }]
        });
      } else if (Array.isArray(m.content)) {
        const parts = [];
        for (const p of m.content) {
          if (!p || !p.type) continue;
          if (p.type === "text" && typeof p.text === "string") parts.push({
            type: "text",
            text: p.text,
            ...cc()
          });
          if (p.type === "image_url") {
            const s = toSrc(p);
            if (s) parts.push({
              type: "image",
              source: s,
              ...cc()
            });
          }
        }
        if (parts.length > 0) msgsOut.push({
          role: "user",
          content: parts
        });
      }
      continue;
    }
    if (m.role === "assistant") {
      const out = {
        role: "assistant",
        content: []
      };
      if (typeof m.content === "string" && m.content.length > 0) {
        out.content.push({
          type: "text",
          text: m.content,
          ...cc()
        });
      }
      if (Array.isArray(m.tool_calls)) {
        for (const tc of m.tool_calls) {
          if (tc.type === "function" && tc.function) {
            let input;
            const a = tc.function.arguments;
            if (typeof a === "string") {
              try {
                input = JSON.parse(a);
              } catch {
                input = a;
              }
            } else input = a;
            const id = tc.id || `toolu_${Math.random().toString(36).slice(2)}`;
            out.content.push({
              type: "tool_use",
              id,
              name: tc.function.name,
              input,
              ...cc()
            });
          }
        }
      }
      if (out.content.length > 0) msgsOut.push(out);
      continue;
    }
    if (m.role === "tool") {
      msgsOut.push({
        role: "user",
        content: [{
          type: "tool_result",
          tool_use_id: m.tool_call_id,
          content: m.content,
          ...cc()
        }]
      });
      continue;
    }
  }
  const tools = Array.isArray(body.tools) ? body.tools.filter((t) => t && typeof t === "object" && t.type === "function").map((t) => ({
    name: t.function.name,
    description: t.function.description,
    input_schema: t.function.parameters,
    ...cc()
  })) : void 0;
  const tcIn = body.tool_choice;
  const tool_choice = (() => {
    if (!tcIn) return void 0;
    if (tcIn === "auto") return {
      type: "auto"
    };
    if (tcIn === "required") return {
      type: "any"
    };
    if (tcIn.type === "function" && tcIn.function?.name) return {
      type: "tool",
      name: tcIn.function.name
    };
    return void 0;
  })();
  const stop_sequences = (() => {
    const v = body.stop;
    if (!v) return void 0;
    if (Array.isArray(v)) return v;
    if (typeof v === "string") return [v];
    return void 0;
  })();
  return {
    max_tokens: body.max_tokens ?? 32e3,
    temperature: body.temperature,
    top_p: body.top_p,
    system: system.length > 0 ? system : void 0,
    messages: msgsOut,
    stream: !!body.stream,
    tools,
    tool_choice,
    stop_sequences
  };
}
function fromAnthropicResponse(resp) {
  if (!resp || typeof resp !== "object") return resp;
  if (Array.isArray(resp.choices)) return resp;
  const isAnthropic = typeof resp.type === "string" && resp.type === "message";
  if (!isAnthropic) return resp;
  const idIn = resp.id;
  const id = typeof idIn === "string" ? idIn.replace(/^msg_/, "chatcmpl_") : `chatcmpl_${Math.random().toString(36).slice(2)}`;
  const model = resp.model;
  const blocks = Array.isArray(resp.content) ? resp.content : [];
  const text = blocks.filter((b) => b && b.type === "text" && typeof b.text === "string").map((b) => b.text).join("");
  const tcs = blocks.filter((b) => b && b.type === "tool_use").map((b) => {
    const name = b.name;
    const args = (() => {
      const inp = b.input;
      if (typeof inp === "string") return inp;
      try {
        return JSON.stringify(inp ?? {});
      } catch {
        return String(inp ?? "");
      }
    })();
    const tid = typeof b.id === "string" && b.id.length > 0 ? b.id : `toolu_${Math.random().toString(36).slice(2)}`;
    return {
      id: tid,
      type: "function",
      function: {
        name,
        arguments: args
      }
    };
  });
  const finish = (r) => {
    if (r === "end_turn") return "stop";
    if (r === "tool_use") return "tool_calls";
    if (r === "max_tokens") return "length";
    if (r === "content_filter") return "content_filter";
    return null;
  };
  const u = resp.usage;
  const usage = (() => {
    if (!u) return void 0;
    const pt = typeof u.input_tokens === "number" ? u.input_tokens : void 0;
    const ct = typeof u.output_tokens === "number" ? u.output_tokens : void 0;
    const total = pt != null && ct != null ? pt + ct : void 0;
    const cached = typeof u.cache_read_input_tokens === "number" ? u.cache_read_input_tokens : void 0;
    const details = cached != null ? {
      cached_tokens: cached
    } : void 0;
    return {
      prompt_tokens: pt,
      completion_tokens: ct,
      total_tokens: total,
      ...details ? {
        prompt_tokens_details: details
      } : {}
    };
  })();
  return {
    id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [{
      index: 0,
      message: {
        role: "assistant",
        ...text && text.length > 0 ? {
          content: text
        } : {},
        ...tcs.length > 0 ? {
          tool_calls: tcs
        } : {}
      },
      finish_reason: finish(resp.stop_reason ?? null)
    }],
    ...usage ? {
      usage
    } : {}
  };
}
function toAnthropicResponse(resp) {
  if (!resp || typeof resp !== "object") return resp;
  if (!Array.isArray(resp.choices)) return resp;
  const choice = resp.choices[0];
  if (!choice) return resp;
  const message = choice.message;
  if (!message) return resp;
  const content = [];
  if (typeof message.content === "string" && message.content.length > 0) content.push({
    type: "text",
    text: message.content
  });
  if (Array.isArray(message.tool_calls)) {
    for (const tc of message.tool_calls) {
      if (tc.type === "function" && tc.function) {
        let input;
        try {
          input = JSON.parse(tc.function.arguments);
        } catch {
          input = tc.function.arguments;
        }
        content.push({
          type: "tool_use",
          id: tc.id,
          name: tc.function.name,
          input
        });
      }
    }
  }
  const stop_reason = (() => {
    const r = choice.finish_reason;
    if (r === "stop") return "end_turn";
    if (r === "tool_calls") return "tool_use";
    if (r === "length") return "max_tokens";
    if (r === "content_filter") return "content_filter";
    return null;
  })();
  const usage = (() => {
    const u = resp.usage;
    if (!u) return void 0;
    return {
      input_tokens: u.prompt_tokens,
      output_tokens: u.completion_tokens,
      cache_read_input_tokens: u.prompt_tokens_details?.cached_tokens
    };
  })();
  return {
    id: resp.id,
    type: "message",
    role: "assistant",
    content: content.length > 0 ? content : [{
      type: "text",
      text: ""
    }],
    model: resp.model,
    stop_reason,
    usage
  };
}
function fromAnthropicChunk(chunk) {
  const lines = chunk.split("\n");
  const dataLine = lines.find((l) => l.startsWith("data: "));
  if (!dataLine) return chunk;
  let json;
  try {
    json = JSON.parse(dataLine.slice(6));
  } catch {
    return chunk;
  }
  const out = {
    id: json.id ?? json.message?.id ?? "",
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1e3),
    model: json.model ?? json.message?.model ?? "",
    choices: []
  };
  if (json.type === "content_block_start") {
    const cb = json.content_block;
    if (cb?.type === "text") {
      out.choices.push({
        index: json.index ?? 0,
        delta: {
          role: "assistant",
          content: ""
        },
        finish_reason: null
      });
    } else if (cb?.type === "tool_use") {
      out.choices.push({
        index: json.index ?? 0,
        delta: {
          tool_calls: [{
            index: json.index ?? 0,
            id: cb.id,
            type: "function",
            function: {
              name: cb.name,
              arguments: ""
            }
          }]
        },
        finish_reason: null
      });
    }
  }
  if (json.type === "content_block_delta") {
    const d = json.delta;
    if (d?.type === "text_delta") {
      out.choices.push({
        index: json.index ?? 0,
        delta: {
          content: d.text
        },
        finish_reason: null
      });
    } else if (d?.type === "input_json_delta") {
      out.choices.push({
        index: json.index ?? 0,
        delta: {
          tool_calls: [{
            index: json.index ?? 0,
            function: {
              arguments: d.partial_json
            }
          }]
        },
        finish_reason: null
      });
    }
  }
  if (json.type === "message_delta") {
    const d = json.delta;
    const finish_reason = (() => {
      const r = d?.stop_reason;
      if (r === "end_turn") return "stop";
      if (r === "tool_use") return "tool_calls";
      if (r === "max_tokens") return "length";
      if (r === "content_filter") return "content_filter";
      return null;
    })();
    out.choices.push({
      index: 0,
      delta: {},
      finish_reason
    });
  }
  if (json.usage) {
    const u = json.usage;
    out.usage = {
      prompt_tokens: u.input_tokens,
      completion_tokens: u.output_tokens,
      total_tokens: (u.input_tokens || 0) + (u.output_tokens || 0),
      ...u.cache_read_input_tokens ? {
        prompt_tokens_details: {
          cached_tokens: u.cache_read_input_tokens
        }
      } : {}
    };
  }
  return out;
}
function toAnthropicChunk(chunk) {
  if (!chunk.choices || !Array.isArray(chunk.choices) || chunk.choices.length === 0) {
    return JSON.stringify({});
  }
  const choice = chunk.choices[0];
  const delta = choice.delta;
  if (!delta) return JSON.stringify({});
  const result = {};
  if (delta.content) {
    result.type = "content_block_delta";
    result.index = 0;
    result.delta = {
      type: "text_delta",
      text: delta.content
    };
  }
  if (delta.tool_calls) {
    for (const tc of delta.tool_calls) {
      if (tc.function?.name) {
        result.type = "content_block_start";
        result.index = tc.index ?? 0;
        result.content_block = {
          type: "tool_use",
          id: tc.id,
          name: tc.function.name,
          input: {}
        };
      } else if (tc.function?.arguments) {
        result.type = "content_block_delta";
        result.index = tc.index ?? 0;
        result.delta = {
          type: "input_json_delta",
          partial_json: tc.function.arguments
        };
      }
    }
  }
  if (choice.finish_reason) {
    const stop_reason = (() => {
      const r = choice.finish_reason;
      if (r === "stop") return "end_turn";
      if (r === "tool_calls") return "tool_use";
      if (r === "length") return "max_tokens";
      if (r === "content_filter") return "content_filter";
      return null;
    })();
    result.type = "message_delta";
    result.delta = {
      stop_reason,
      stop_sequence: null
    };
  }
  if (chunk.usage) {
    const u = chunk.usage;
    result.usage = {
      input_tokens: u.prompt_tokens,
      output_tokens: u.completion_tokens,
      cache_read_input_tokens: u.prompt_tokens_details?.cached_tokens
    };
  }
  return JSON.stringify(result);
}
const openaiHelper = ({
  workspaceID
}) => ({
  format: "openai",
  modifyUrl: (providerApi) => providerApi + "/responses",
  modifyHeaders: (headers, apiKey, _stickyId) => {
    headers.set("authorization", `Bearer ${apiKey}`);
  },
  modifyBody: (body) => body,
  createBinaryStreamDecoder: () => void 0,
  createUsageParser: () => {
    let usage;
    return {
      parse: (chunk) => {
        const [event, data] = chunk.split("\n");
        if (event !== "event: response.completed") return;
        if (!data.startsWith("data: ")) return;
        let json;
        try {
          json = JSON.parse(data.slice(6));
        } catch {
          return;
        }
        if (!json.response?.usage) return;
        usage = json.response.usage;
      },
      retrieve: () => usage
    };
  },
  extractUsage: (response) => response.usage ?? response.response?.usage,
  normalizeUsage: (usage) => {
    const inputTokens = usage.input_tokens ?? 0;
    const outputTokens = usage.output_tokens ?? 0;
    const reasoningTokens = usage.output_tokens_details?.reasoning_tokens ?? void 0;
    const cacheReadTokens = usage.input_tokens_details?.cached_tokens ?? void 0;
    const cacheWriteTokens = usage.input_tokens_details?.cache_write_tokens ?? void 0;
    return {
      inputTokens: inputTokens - (cacheReadTokens ?? 0),
      outputTokens,
      reasoningTokens,
      cacheReadTokens,
      cacheWrite5mTokens: cacheWriteTokens,
      cacheWrite1hTokens: void 0
    };
  }
});
function fromOpenaiRequest(body) {
  if (!body || typeof body !== "object") return body;
  const toImg = (p) => {
    if (!p || typeof p !== "object") return void 0;
    if (p.type === "image_url" && p.image_url) return {
      type: "image_url",
      image_url: p.image_url
    };
    if (p.type === "input_image" && p.image_url) return {
      type: "image_url",
      image_url: p.image_url
    };
    const s = p.source;
    if (!s || typeof s !== "object") return void 0;
    if (s.type === "url" && typeof s.url === "string") return {
      type: "image_url",
      image_url: {
        url: s.url
      }
    };
    if (s.type === "base64" && typeof s.media_type === "string" && typeof s.data === "string") return {
      type: "image_url",
      image_url: {
        url: `data:${s.media_type};base64,${s.data}`
      }
    };
    return void 0;
  };
  const msgs = [];
  const inMsgs = Array.isArray(body.input) ? body.input : Array.isArray(body.messages) ? body.messages : [];
  for (const m of inMsgs) {
    if (!m) continue;
    if (!m.role && m.type) {
      if (m.type === "function_call") {
        const name = m.name;
        const a = m.arguments;
        const args = typeof a === "string" ? a : JSON.stringify(a ?? {});
        msgs.push({
          role: "assistant",
          tool_calls: [{
            id: m.id,
            type: "function",
            function: {
              name,
              arguments: args
            }
          }]
        });
      }
      if (m.type === "function_call_output") {
        const id = m.call_id;
        const out = m.output;
        const content = typeof out === "string" ? out : JSON.stringify(out);
        msgs.push({
          role: "tool",
          tool_call_id: id,
          content
        });
      }
      continue;
    }
    if (m.role === "system" || m.role === "developer") {
      const c = m.content;
      if (typeof c === "string" && c.length > 0) msgs.push({
        role: "system",
        content: c
      });
      if (Array.isArray(c)) {
        const t = c.find((p) => p && typeof p.text === "string");
        if (t && typeof t.text === "string" && t.text.length > 0) msgs.push({
          role: "system",
          content: t.text
        });
      }
      continue;
    }
    if (m.role === "user") {
      const c = m.content;
      if (typeof c === "string") {
        msgs.push({
          role: "user",
          content: c
        });
      } else if (Array.isArray(c)) {
        const parts = [];
        for (const p of c) {
          if (!p || !p.type) continue;
          if ((p.type === "text" || p.type === "input_text") && typeof p.text === "string") parts.push({
            type: "text",
            text: p.text
          });
          const ip = toImg(p);
          if (ip) parts.push(ip);
          if (p.type === "tool_result") {
            const id = p.tool_call_id;
            const content = typeof p.content === "string" ? p.content : JSON.stringify(p.content);
            msgs.push({
              role: "tool",
              tool_call_id: id,
              content
            });
          }
        }
        if (parts.length === 1 && parts[0].type === "text") msgs.push({
          role: "user",
          content: parts[0].text
        });
        else if (parts.length > 0) msgs.push({
          role: "user",
          content: parts
        });
      }
      continue;
    }
    if (m.role === "assistant") {
      const c = m.content;
      const out = {
        role: "assistant"
      };
      if (typeof c === "string" && c.length > 0) out.content = c;
      if (Array.isArray(m.tool_calls)) out.tool_calls = m.tool_calls;
      msgs.push(out);
      continue;
    }
    if (m.role === "tool") {
      msgs.push({
        role: "tool",
        tool_call_id: m.tool_call_id,
        content: m.content
      });
      continue;
    }
  }
  const tcIn = body.tool_choice;
  const tc = (() => {
    if (!tcIn) return void 0;
    if (tcIn === "auto") return "auto";
    if (tcIn === "required") return "required";
    if (tcIn.type === "function" && tcIn.function?.name) return {
      type: "function",
      function: {
        name: tcIn.function.name
      }
    };
    return void 0;
  })();
  const stop = (() => {
    const v = body.stop_sequences ?? body.stop;
    if (!v) return void 0;
    if (Array.isArray(v)) return v.length === 1 ? v[0] : v;
    if (typeof v === "string") return v;
    return void 0;
  })();
  return {
    model: body.model,
    max_tokens: body.max_output_tokens ?? body.max_tokens,
    temperature: body.temperature,
    top_p: body.top_p,
    stop,
    messages: msgs,
    stream: !!body.stream,
    tools: Array.isArray(body.tools) ? body.tools : void 0,
    tool_choice: tc
  };
}
function toOpenaiRequest(body) {
  if (!body || typeof body !== "object") return body;
  const msgsIn = Array.isArray(body.messages) ? body.messages : [];
  const input = [];
  const toPart = (p) => {
    if (!p || typeof p !== "object") return void 0;
    if (p.type === "text" && typeof p.text === "string") return {
      type: "input_text",
      text: p.text
    };
    if (p.type === "image_url" && p.image_url) return {
      type: "input_image",
      image_url: p.image_url
    };
    const s = p.source;
    if (!s || typeof s !== "object") return void 0;
    if (s.type === "url" && typeof s.url === "string") return {
      type: "input_image",
      image_url: {
        url: s.url
      }
    };
    if (s.type === "base64" && typeof s.media_type === "string" && typeof s.data === "string") return {
      type: "input_image",
      image_url: {
        url: `data:${s.media_type};base64,${s.data}`
      }
    };
    return void 0;
  };
  for (const m of msgsIn) {
    if (!m || !m.role) continue;
    if (m.role === "system") {
      const c = m.content;
      if (typeof c === "string") input.push({
        role: "system",
        content: c
      });
      continue;
    }
    if (m.role === "user") {
      const c = m.content;
      if (typeof c === "string") {
        input.push({
          role: "user",
          content: [{
            type: "input_text",
            text: c
          }]
        });
      } else if (Array.isArray(c)) {
        const parts = [];
        for (const p of c) {
          const op = toPart(p);
          if (op) parts.push(op);
        }
        if (parts.length > 0) input.push({
          role: "user",
          content: parts
        });
      }
      continue;
    }
    if (m.role === "assistant") {
      const c = m.content;
      if (typeof c === "string" && c.length > 0) {
        input.push({
          role: "assistant",
          content: [{
            type: "output_text",
            text: c
          }]
        });
      }
      if (Array.isArray(m.tool_calls)) {
        for (const tc of m.tool_calls) {
          if (tc.type === "function" && tc.function) {
            const name = tc.function.name;
            const a = tc.function.arguments;
            const args = typeof a === "string" ? a : JSON.stringify(a);
            input.push({
              type: "function_call",
              call_id: tc.id,
              name,
              arguments: args
            });
          }
        }
      }
      continue;
    }
    if (m.role === "tool") {
      const out = typeof m.content === "string" ? m.content : JSON.stringify(m.content);
      input.push({
        type: "function_call_output",
        call_id: m.tool_call_id,
        output: out
      });
      continue;
    }
  }
  const stop_sequences = (() => {
    const v = body.stop;
    if (!v) return void 0;
    if (Array.isArray(v)) return v;
    if (typeof v === "string") return [v];
    return void 0;
  })();
  const tcIn = body.tool_choice;
  const tool_choice = (() => {
    if (!tcIn) return void 0;
    if (tcIn === "auto") return "auto";
    if (tcIn === "required") return "required";
    if (tcIn.type === "function" && tcIn.function?.name) return {
      type: "function",
      function: {
        name: tcIn.function.name
      }
    };
    return void 0;
  })();
  const tools = (() => {
    if (!Array.isArray(body.tools)) return void 0;
    return body.tools.map((tool) => {
      if (tool.type === "function") {
        return {
          type: "function",
          name: tool.function?.name,
          description: tool.function?.description,
          parameters: tool.function?.parameters,
          strict: tool.function?.strict
        };
      }
      return tool;
    });
  })();
  return {
    model: body.model,
    input,
    max_output_tokens: body.max_tokens,
    top_p: body.top_p,
    stop_sequences,
    stream: !!body.stream,
    tools,
    tool_choice,
    include: Array.isArray(body.include) ? body.include : void 0,
    truncation: body.truncation,
    metadata: body.metadata,
    store: body.store,
    user: body.user,
    text: {
      verbosity: body.model === "gpt-5-codex" ? "medium" : "low"
    },
    reasoning: {
      effort: "medium"
    }
  };
}
function fromOpenaiResponse(resp) {
  if (!resp || typeof resp !== "object") return resp;
  if (Array.isArray(resp.choices)) return resp;
  const r = resp.response ?? resp;
  if (!r || typeof r !== "object") return resp;
  const idIn = r.id;
  const id = typeof idIn === "string" ? idIn.replace(/^resp_/, "chatcmpl_") : `chatcmpl_${Math.random().toString(36).slice(2)}`;
  const model = r.model ?? resp.model;
  const out = Array.isArray(r.output) ? r.output : [];
  const text = out.filter((o) => o && o.type === "message" && Array.isArray(o.content)).flatMap((o) => o.content).filter((p) => p && p.type === "output_text" && typeof p.text === "string").map((p) => p.text).join("");
  const tcs = out.filter((o) => o && o.type === "function_call").map((o) => {
    const name = o.name;
    const a = o.arguments;
    const args = typeof a === "string" ? a : JSON.stringify(a ?? {});
    const tid = typeof o.id === "string" && o.id.length > 0 ? o.id : `toolu_${Math.random().toString(36).slice(2)}`;
    return {
      id: tid,
      type: "function",
      function: {
        name,
        arguments: args
      }
    };
  });
  const finish = (r2) => {
    if (r2 === "stop") return "stop";
    if (r2 === "tool_call" || r2 === "tool_calls") return "tool_calls";
    if (r2 === "length" || r2 === "max_output_tokens") return "length";
    if (r2 === "content_filter") return "content_filter";
    return null;
  };
  const u = r.usage ?? resp.usage;
  const usage = (() => {
    if (!u) return void 0;
    const pt = typeof u.input_tokens === "number" ? u.input_tokens : void 0;
    const ct = typeof u.output_tokens === "number" ? u.output_tokens : void 0;
    const total = pt != null && ct != null ? pt + ct : void 0;
    const cached = u.input_tokens_details?.cached_tokens;
    const details = typeof cached === "number" ? {
      cached_tokens: cached
    } : void 0;
    return {
      prompt_tokens: pt,
      completion_tokens: ct,
      total_tokens: total,
      ...details ? {
        prompt_tokens_details: details
      } : {}
    };
  })();
  return {
    id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [{
      index: 0,
      message: {
        role: "assistant",
        ...text && text.length > 0 ? {
          content: text
        } : {},
        ...tcs.length > 0 ? {
          tool_calls: tcs
        } : {}
      },
      finish_reason: finish(r.stop_reason ?? null)
    }],
    ...usage ? {
      usage
    } : {}
  };
}
function toOpenaiResponse(resp) {
  if (!resp || typeof resp !== "object") return resp;
  if (!Array.isArray(resp.choices)) return resp;
  const choice = resp.choices[0];
  if (!choice) return resp;
  const msg = choice.message;
  if (!msg) return resp;
  const outputItems = [];
  if (typeof msg.content === "string" && msg.content.length > 0) {
    outputItems.push({
      id: `msg_${Math.random().toString(36).slice(2)}`,
      type: "message",
      status: "completed",
      role: "assistant",
      content: [{
        type: "output_text",
        text: msg.content,
        annotations: [],
        logprobs: []
      }]
    });
  }
  if (Array.isArray(msg.tool_calls)) {
    for (const tc of msg.tool_calls) {
      if (tc.type === "function" && tc.function) {
        outputItems.push({
          id: tc.id,
          type: "function_call",
          name: tc.function.name,
          call_id: tc.id,
          arguments: tc.function.arguments
        });
      }
    }
  }
  const stop_reason = (() => {
    const r = choice.finish_reason;
    if (r === "stop") return "stop";
    if (r === "tool_calls") return "tool_call";
    if (r === "length") return "max_output_tokens";
    if (r === "content_filter") return "content_filter";
    return null;
  })();
  const usage = (() => {
    const u = resp.usage;
    if (!u) return void 0;
    return {
      input_tokens: u.prompt_tokens,
      output_tokens: u.completion_tokens,
      total_tokens: u.total_tokens,
      ...u.prompt_tokens_details?.cached_tokens ? {
        input_tokens_details: {
          cached_tokens: u.prompt_tokens_details.cached_tokens
        }
      } : {}
    };
  })();
  return {
    id: resp.id?.replace(/^chatcmpl_/, "resp_") ?? `resp_${Math.random().toString(36).slice(2)}`,
    object: "response",
    model: resp.model,
    output: outputItems,
    stop_reason,
    usage
  };
}
function fromOpenaiChunk(chunk) {
  const lines = chunk.split("\n");
  const ev = lines[0];
  const dl = lines[1];
  if (!ev || !dl || !dl.startsWith("data: ")) return chunk;
  let json;
  try {
    json = JSON.parse(dl.slice(6));
  } catch {
    return chunk;
  }
  const respObj = json.response ?? {};
  const out = {
    id: respObj.id ?? json.id ?? "",
    object: "chat.completion.chunk",
    created: Math.floor(Date.now() / 1e3),
    model: respObj.model ?? json.model ?? "",
    choices: []
  };
  const e = ev.replace("event: ", "").trim();
  if (e === "response.output_text.delta") {
    const d = json.delta ?? json.text ?? json.output_text_delta;
    if (typeof d === "string" && d.length > 0) out.choices.push({
      index: 0,
      delta: {
        content: d
      },
      finish_reason: null
    });
  }
  if (e === "response.output_item.added" && json.item?.type === "function_call") {
    const name = json.item?.name;
    const id = json.item?.id;
    if (typeof name === "string" && name.length > 0) {
      out.choices.push({
        index: 0,
        delta: {
          tool_calls: [{
            index: 0,
            id,
            type: "function",
            function: {
              name,
              arguments: ""
            }
          }]
        },
        finish_reason: null
      });
    }
  }
  if (e === "response.function_call_arguments.delta") {
    const a = json.delta ?? json.arguments_delta;
    if (typeof a === "string" && a.length > 0) {
      out.choices.push({
        index: 0,
        delta: {
          tool_calls: [{
            index: 0,
            function: {
              arguments: a
            }
          }]
        },
        finish_reason: null
      });
    }
  }
  if (e === "response.completed") {
    const fr = (() => {
      const sr = respObj.stop_reason ?? json.stop_reason;
      if (sr === "stop") return "stop";
      if (sr === "tool_call" || sr === "tool_calls") return "tool_calls";
      if (sr === "length" || sr === "max_output_tokens") return "length";
      if (sr === "content_filter") return "content_filter";
      return null;
    })();
    out.choices.push({
      index: 0,
      delta: {},
      finish_reason: fr
    });
    const u = respObj.usage ?? json.response?.usage;
    if (u) {
      out.usage = {
        prompt_tokens: u.input_tokens,
        completion_tokens: u.output_tokens,
        total_tokens: (u.input_tokens || 0) + (u.output_tokens || 0),
        ...u.input_tokens_details?.cached_tokens ? {
          prompt_tokens_details: {
            cached_tokens: u.input_tokens_details.cached_tokens
          }
        } : {}
      };
    }
  }
  return out;
}
function toOpenaiChunk(chunk) {
  if (!chunk.choices || !Array.isArray(chunk.choices) || chunk.choices.length === 0) {
    return "";
  }
  const choice = chunk.choices[0];
  const d = choice.delta;
  if (!d) return "";
  const id = chunk.id;
  const model = chunk.model;
  if (d.content) {
    const data = {
      id,
      type: "response.output_text.delta",
      delta: d.content,
      response: {
        id,
        model
      }
    };
    return `event: response.output_text.delta
data: ${JSON.stringify(data)}`;
  }
  if (d.tool_calls) {
    for (const tc of d.tool_calls) {
      if (tc.function?.name) {
        const data = {
          type: "response.output_item.added",
          output_index: 0,
          item: {
            id: tc.id,
            type: "function_call",
            name: tc.function.name,
            call_id: tc.id,
            arguments: ""
          }
        };
        return `event: response.output_item.added
data: ${JSON.stringify(data)}`;
      }
      if (tc.function?.arguments) {
        const data = {
          type: "response.function_call_arguments.delta",
          output_index: 0,
          delta: tc.function.arguments
        };
        return `event: response.function_call_arguments.delta
data: ${JSON.stringify(data)}`;
      }
    }
  }
  if (choice.finish_reason) {
    const u = chunk.usage;
    const usage = u ? {
      input_tokens: u.prompt_tokens,
      output_tokens: u.completion_tokens,
      total_tokens: u.total_tokens,
      ...u.prompt_tokens_details?.cached_tokens ? {
        input_tokens_details: {
          cached_tokens: u.prompt_tokens_details.cached_tokens
        }
      } : {}
    } : void 0;
    const data = {
      id,
      type: "response.completed",
      response: {
        id,
        model,
        ...usage ? {
          usage
        } : {}
      }
    };
    return `event: response.completed
data: ${JSON.stringify(data)}`;
  }
  return "";
}
const oaCompatHelper = ({
  adjustCacheUsage
}) => ({
  format: "oa-compat",
  modifyUrl: (providerApi) => providerApi + "/chat/completions",
  modifyHeaders: (headers, apiKey, stickyId) => {
    headers.set("authorization", `Bearer ${apiKey}`);
    headers.set("x-session-affinity", stickyId);
  },
  modifyBody: (body, _workspaceID) => {
    return {
      ...body,
      ...body.stream ? {
        stream_options: {
          include_usage: true
        }
      } : {}
    };
  },
  createBinaryStreamDecoder: () => void 0,
  createUsageParser: () => {
    let usage;
    return {
      parse: (chunk) => {
        if (!chunk.startsWith("data: ")) return;
        let json;
        try {
          json = JSON.parse(chunk.slice(6));
        } catch {
          return;
        }
        if (!json.usage) return;
        usage = json.usage;
      },
      retrieve: () => usage
    };
  },
  extractUsage: (response) => response.usage,
  normalizeUsage: (usage) => {
    let inputTokens = usage.prompt_tokens ?? 0;
    const outputTokens = usage.completion_tokens ?? 0;
    const reasoningTokens = usage.completion_tokens_details?.reasoning_tokens ?? void 0;
    let cacheReadTokens = usage.cached_tokens ?? usage.prompt_tokens_details?.cached_tokens ?? void 0;
    const cacheWriteTokens = usage.prompt_tokens_details?.cache_creation_input_tokens ?? void 0;
    if (adjustCacheUsage && !cacheReadTokens) {
      cacheReadTokens = Math.floor(inputTokens * 0.9);
    }
    return {
      inputTokens: inputTokens - (cacheReadTokens ?? 0),
      outputTokens,
      reasoningTokens,
      cacheReadTokens,
      cacheWrite5mTokens: cacheWriteTokens,
      cacheWrite1hTokens: void 0
    };
  }
});
function fromOaCompatibleRequest(body) {
  if (!body || typeof body !== "object") return body;
  const msgsIn = Array.isArray(body.messages) ? body.messages : [];
  const msgsOut = [];
  for (const m of msgsIn) {
    if (!m || !m.role) continue;
    if (m.role === "system") {
      if (typeof m.content === "string" && m.content.length > 0) msgsOut.push({
        role: "system",
        content: m.content
      });
      continue;
    }
    if (m.role === "user") {
      if (typeof m.content === "string") {
        msgsOut.push({
          role: "user",
          content: m.content
        });
      } else if (Array.isArray(m.content)) {
        const parts = [];
        for (const p of m.content) {
          if (!p || !p.type) continue;
          if (p.type === "text" && typeof p.text === "string") parts.push({
            type: "text",
            text: p.text
          });
          if (p.type === "image_url") parts.push({
            type: "image_url",
            image_url: p.image_url
          });
        }
        if (parts.length === 1 && parts[0].type === "text") msgsOut.push({
          role: "user",
          content: parts[0].text
        });
        else if (parts.length > 0) msgsOut.push({
          role: "user",
          content: parts
        });
      }
      continue;
    }
    if (m.role === "assistant") {
      const out = {
        role: "assistant"
      };
      if (typeof m.content === "string") out.content = m.content;
      if (Array.isArray(m.tool_calls)) out.tool_calls = m.tool_calls;
      msgsOut.push(out);
      continue;
    }
    if (m.role === "tool") {
      msgsOut.push({
        role: "tool",
        tool_call_id: m.tool_call_id,
        content: m.content
      });
      continue;
    }
  }
  return {
    model: body.model,
    max_tokens: body.max_tokens,
    temperature: body.temperature,
    top_p: body.top_p,
    stop: body.stop,
    messages: msgsOut,
    stream: !!body.stream,
    tools: Array.isArray(body.tools) ? body.tools : void 0,
    tool_choice: body.tool_choice
  };
}
function toOaCompatibleRequest(body) {
  if (!body || typeof body !== "object") return body;
  const msgsIn = Array.isArray(body.messages) ? body.messages : [];
  const msgsOut = [];
  const toImg = (p) => {
    if (!p || typeof p !== "object") return void 0;
    if (p.type === "image_url" && p.image_url) return {
      type: "image_url",
      image_url: p.image_url
    };
    const s = p.source;
    if (!s || typeof s !== "object") return void 0;
    if (s.type === "url" && typeof s.url === "string") return {
      type: "image_url",
      image_url: {
        url: s.url
      }
    };
    if (s.type === "base64" && typeof s.media_type === "string" && typeof s.data === "string") return {
      type: "image_url",
      image_url: {
        url: `data:${s.media_type};base64,${s.data}`
      }
    };
    return void 0;
  };
  for (const m of msgsIn) {
    if (!m || !m.role) continue;
    if (m.role === "system") {
      if (typeof m.content === "string" && m.content.length > 0) msgsOut.push({
        role: "system",
        content: m.content
      });
      continue;
    }
    if (m.role === "user") {
      if (typeof m.content === "string") {
        msgsOut.push({
          role: "user",
          content: m.content
        });
        continue;
      }
      if (Array.isArray(m.content)) {
        const parts = [];
        for (const p of m.content) {
          if (!p || !p.type) continue;
          if (p.type === "text" && typeof p.text === "string") parts.push({
            type: "text",
            text: p.text
          });
          const ip = toImg(p);
          if (ip) parts.push(ip);
        }
        if (parts.length === 1 && parts[0].type === "text") msgsOut.push({
          role: "user",
          content: parts[0].text
        });
        else if (parts.length > 0) msgsOut.push({
          role: "user",
          content: parts
        });
      }
      continue;
    }
    if (m.role === "assistant") {
      const out = {
        role: "assistant"
      };
      if (typeof m.content === "string") out.content = m.content;
      if (Array.isArray(m.tool_calls)) out.tool_calls = m.tool_calls;
      msgsOut.push(out);
      continue;
    }
    if (m.role === "tool") {
      msgsOut.push({
        role: "tool",
        tool_call_id: m.tool_call_id,
        content: m.content
      });
      continue;
    }
  }
  const tools = Array.isArray(body.tools) ? body.tools.map((tool) => ({
    type: "function",
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.parameters
    }
  })) : void 0;
  return {
    model: body.model,
    max_tokens: body.max_tokens,
    temperature: body.temperature,
    top_p: body.top_p,
    stop: body.stop,
    messages: msgsOut,
    stream: !!body.stream,
    tools,
    tool_choice: body.tool_choice,
    response_format: body.response_format
  };
}
function fromOaCompatibleResponse(resp) {
  if (!resp || typeof resp !== "object") return resp;
  if (!Array.isArray(resp.choices)) return resp;
  const choice = resp.choices[0];
  if (!choice) return resp;
  const message = choice.message;
  if (!message) return resp;
  const content = [];
  if (typeof message.content === "string" && message.content.length > 0) {
    content.push({
      type: "text",
      text: message.content
    });
  }
  if (Array.isArray(message.tool_calls)) {
    for (const toolCall of message.tool_calls) {
      if (toolCall.type === "function" && toolCall.function) {
        let input;
        try {
          input = JSON.parse(toolCall.function.arguments);
        } catch {
          input = toolCall.function.arguments;
        }
        content.push({
          type: "tool_use",
          id: toolCall.id,
          name: toolCall.function.name,
          input
        });
      }
    }
  }
  const stopReason = (() => {
    const reason = choice.finish_reason;
    if (reason === "stop") return "stop";
    if (reason === "tool_calls") return "tool_calls";
    if (reason === "length") return "length";
    if (reason === "content_filter") return "content_filter";
    return null;
  })();
  const usage = (() => {
    const u = resp.usage;
    if (!u) return void 0;
    return {
      prompt_tokens: u.prompt_tokens,
      completion_tokens: u.completion_tokens,
      total_tokens: u.total_tokens,
      ...u.prompt_tokens_details?.cached_tokens ? {
        prompt_tokens_details: {
          cached_tokens: u.prompt_tokens_details.cached_tokens
        }
      } : {}
    };
  })();
  return {
    id: resp.id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model: resp.model,
    choices: [{
      index: 0,
      message: {
        role: "assistant",
        ...content.some((c) => c.type === "text") ? {
          content: content.filter((c) => c.type === "text").map((c) => c.text).join("")
        } : {},
        ...content.some((c) => c.type === "tool_use") ? {
          tool_calls: content.filter((c) => c.type === "tool_use").map((c) => ({
            id: c.id,
            type: "function",
            function: {
              name: c.name,
              arguments: typeof c.input === "string" ? c.input : JSON.stringify(c.input)
            }
          }))
        } : {}
      },
      finish_reason: stopReason
    }],
    ...usage ? {
      usage
    } : {}
  };
}
function toOaCompatibleResponse(resp) {
  if (!resp || typeof resp !== "object") return resp;
  if (Array.isArray(resp.choices)) return resp;
  const isAnthropic = typeof resp.type === "string" && resp.type === "message";
  if (!isAnthropic) return resp;
  const idIn = resp.id;
  const id = typeof idIn === "string" ? idIn.replace(/^msg_/, "chatcmpl_") : `chatcmpl_${Math.random().toString(36).slice(2)}`;
  const model = resp.model;
  const blocks = Array.isArray(resp.content) ? resp.content : [];
  const text = blocks.filter((b) => b && b.type === "text" && typeof b.text === "string").map((b) => b.text).join("");
  const tcs = blocks.filter((b) => b && b.type === "tool_use").map((b) => {
    const name = b.name;
    const args = (() => {
      const inp = b.input;
      if (typeof inp === "string") return inp;
      try {
        return JSON.stringify(inp ?? {});
      } catch {
        return String(inp ?? "");
      }
    })();
    const tid = typeof b.id === "string" && b.id.length > 0 ? b.id : `toolu_${Math.random().toString(36).slice(2)}`;
    return {
      id: tid,
      type: "function",
      function: {
        name,
        arguments: args
      }
    };
  });
  const finish = (r) => {
    if (r === "end_turn") return "stop";
    if (r === "tool_use") return "tool_calls";
    if (r === "max_tokens") return "length";
    if (r === "content_filter") return "content_filter";
    return null;
  };
  const u = resp.usage;
  const usage = (() => {
    if (!u) return void 0;
    const pt = typeof u.input_tokens === "number" ? u.input_tokens : void 0;
    const ct = typeof u.output_tokens === "number" ? u.output_tokens : void 0;
    const total = pt != null && ct != null ? pt + ct : void 0;
    const cached = typeof u.cache_read_input_tokens === "number" ? u.cache_read_input_tokens : void 0;
    const details = cached != null ? {
      cached_tokens: cached
    } : void 0;
    return {
      prompt_tokens: pt,
      completion_tokens: ct,
      total_tokens: total,
      ...details ? {
        prompt_tokens_details: details
      } : {}
    };
  })();
  return {
    id,
    object: "chat.completion",
    created: Math.floor(Date.now() / 1e3),
    model,
    choices: [{
      index: 0,
      message: {
        role: "assistant",
        ...text && text.length > 0 ? {
          content: text
        } : {},
        ...tcs.length > 0 ? {
          tool_calls: tcs
        } : {}
      },
      finish_reason: finish(resp.stop_reason ?? null)
    }],
    ...usage ? {
      usage
    } : {}
  };
}
function fromOaCompatibleChunk(chunk) {
  if (!chunk.startsWith("data: ")) return chunk;
  let json;
  try {
    json = JSON.parse(chunk.slice(6));
  } catch {
    return chunk;
  }
  if (!json.choices || !Array.isArray(json.choices) || json.choices.length === 0) {
    return chunk;
  }
  const choice = json.choices[0];
  const delta = choice.delta;
  if (!delta) return chunk;
  const result = {
    id: json.id ?? "",
    object: "chat.completion.chunk",
    created: json.created ?? Math.floor(Date.now() / 1e3),
    model: json.model ?? "",
    choices: []
  };
  if (delta.content) {
    result.choices.push({
      index: choice.index ?? 0,
      delta: {
        content: delta.content
      },
      finish_reason: null
    });
  }
  if (delta.tool_calls) {
    for (const toolCall of delta.tool_calls) {
      result.choices.push({
        index: choice.index ?? 0,
        delta: {
          tool_calls: [{
            index: toolCall.index ?? 0,
            id: toolCall.id,
            type: toolCall.type ?? "function",
            function: toolCall.function
          }]
        },
        finish_reason: null
      });
    }
  }
  if (choice.finish_reason) {
    result.choices.push({
      index: choice.index ?? 0,
      delta: {},
      finish_reason: choice.finish_reason
    });
  }
  if (json.usage) {
    const usage = json.usage;
    result.usage = {
      prompt_tokens: usage.prompt_tokens,
      completion_tokens: usage.completion_tokens,
      total_tokens: usage.total_tokens,
      ...usage.prompt_tokens_details?.cached_tokens ? {
        prompt_tokens_details: {
          cached_tokens: usage.prompt_tokens_details.cached_tokens
        }
      } : {}
    };
  }
  return result;
}
function toOaCompatibleChunk(chunk) {
  const result = {
    id: chunk.id,
    object: "chat.completion.chunk",
    created: chunk.created,
    model: chunk.model,
    choices: []
  };
  if (!chunk.choices || chunk.choices.length === 0) {
    return `data: ${JSON.stringify(result)}`;
  }
  const choice = chunk.choices[0];
  const delta = choice.delta;
  if (delta?.role) {
    result.choices.push({
      index: choice.index,
      delta: {
        role: delta.role
      },
      finish_reason: null
    });
  }
  if (delta?.content) {
    result.choices.push({
      index: choice.index,
      delta: {
        content: delta.content
      },
      finish_reason: null
    });
  }
  if (delta?.tool_calls) {
    for (const tc of delta.tool_calls) {
      result.choices.push({
        index: choice.index,
        delta: {
          tool_calls: [{
            index: tc.index,
            id: tc.id,
            type: tc.type,
            function: tc.function
          }]
        },
        finish_reason: null
      });
    }
  }
  if (choice.finish_reason) {
    result.choices.push({
      index: choice.index,
      delta: {},
      finish_reason: choice.finish_reason
    });
  }
  if (chunk.usage) {
    result.usage = {
      prompt_tokens: chunk.usage.prompt_tokens,
      completion_tokens: chunk.usage.completion_tokens,
      total_tokens: chunk.usage.total_tokens,
      ...chunk.usage.prompt_tokens_details?.cached_tokens ? {
        prompt_tokens_details: {
          cached_tokens: chunk.usage.prompt_tokens_details.cached_tokens
        }
      } : {}
    };
  }
  return `data: ${JSON.stringify(result)}`;
}
function buildCostChunk(format, cost) {
  switch (format) {
    case "anthropic":
      return `event: ping
data: ${JSON.stringify({
        type: "ping",
        cost
      })}

`;
    case "openai":
      return `event: ping
data: ${JSON.stringify({
        type: "ping",
        cost
      })}

`;
    case "oa-compat":
      return `data: ${JSON.stringify({
        choices: [],
        cost
      })}

`;
    default:
      return `data: ${JSON.stringify({
        type: "ping",
        cost
      })}

`;
  }
}
function createBodyConverter(from, to) {
  return (body) => {
    if (from === to) return body;
    let raw;
    if (from === "anthropic") raw = fromAnthropicRequest(body);
    else if (from === "openai") raw = fromOpenaiRequest(body);
    else raw = fromOaCompatibleRequest(body);
    if (to === "anthropic") return toAnthropicRequest(raw);
    if (to === "openai") return toOpenaiRequest(raw);
    if (to === "oa-compat") return toOaCompatibleRequest(raw);
  };
}
function createStreamPartConverter(from, to) {
  return (part) => {
    if (from === to) return part;
    let raw;
    if (from === "anthropic") raw = fromAnthropicChunk(part);
    else if (from === "openai") raw = fromOpenaiChunk(part);
    else raw = fromOaCompatibleChunk(part);
    if (typeof raw === "string") return raw;
    if (to === "anthropic") return toAnthropicChunk(raw);
    if (to === "openai") return toOpenaiChunk(raw);
    if (to === "oa-compat") return toOaCompatibleChunk(raw);
  };
}
function createResponseConverter(from, to) {
  return (response) => {
    if (from === to) return response;
    let raw;
    if (from === "anthropic") raw = fromAnthropicResponse(response);
    else if (from === "openai") raw = fromOpenaiResponse(response);
    else raw = fromOaCompatibleResponse(response);
    if (to === "anthropic") return toAnthropicResponse(raw);
    if (to === "openai") return toOpenaiResponse(raw);
    if (to === "oa-compat") return toOaCompatibleResponse(raw);
  };
}
const googleHelper = ({
  providerModel
}) => ({
  format: "google",
  modifyUrl: (providerApi, isStream) => `${providerApi}/models/${providerModel}:${isStream ? "streamGenerateContent?alt=sse" : "generateContent"}`,
  modifyHeaders: (headers, apiKey, _stickyId) => {
    headers.set("x-goog-api-key", apiKey);
  },
  modifyBody: (body) => {
    return body;
  },
  createBinaryStreamDecoder: () => void 0,
  createUsageParser: () => {
    let usage;
    return {
      parse: (chunk) => {
        if (!chunk.startsWith("data: ")) return;
        let json;
        try {
          json = JSON.parse(chunk.slice(6));
        } catch {
          return;
        }
        if (!json.usageMetadata) return;
        usage = json.usageMetadata;
      },
      retrieve: () => usage
    };
  },
  extractUsage: (response) => response.usageMetadata,
  normalizeUsage: (usage) => {
    const inputTokens = usage.promptTokenCount ?? 0;
    const outputTokens = usage.candidatesTokenCount ?? 0;
    const reasoningTokens = usage.thoughtsTokenCount ?? 0;
    const cacheReadTokens = usage.cachedContentTokenCount ?? 0;
    return {
      inputTokens: inputTokens - cacheReadTokens,
      outputTokens: outputTokens + reasoningTokens,
      reasoningTokens,
      cacheReadTokens,
      cacheWrite5mTokens: void 0,
      cacheWrite1hTokens: void 0
    };
  }
});
let redis;
function getRedis() {
  if (redis) return redis;
  redis = new Redis2({
    url: Resource.UpstashRedisRestUrl.value,
    token: Resource.UpstashRedisRestToken.value,
    enableTelemetry: false
  });
  return redis;
}
function buildRateLimitKey(kind, identifier, interval) {
  return `${Resource.App.stage}:ratelimit:${kind}:${identifier}${interval ? `:${interval}` : ""}`;
}
function createRateLimiter$1(modelId, rateLimit, rawIp, request) {
  const dict = i18n(localeFromRequest(request));
  const limits = Subscription.getFreeLimits();
  const dailyLimit = rateLimit ?? limits.dailyRequests;
  const isDefaultModel = !rateLimit;
  const ip = !rawIp.length ? "unknown" : rawIp;
  const now = Date.now();
  const dailyInterval = rateLimit ? `${buildYYYYMMDD(now)}${modelId.substring(0, 2)}` : buildYYYYMMDD(now);
  const retryAfter = getRetryAfterDay(now);
  const redis2 = getRedis();
  const lifetimeKey = buildRateLimitKey("ip", ip);
  const dailyKey = buildRateLimitKey("ip", ip, dailyInterval);
  let isNew = false;
  return {
    check: async () => {
      const counts = await redis2.mget(isDefaultModel ? [lifetimeKey, dailyKey] : [dailyKey]);
      const lifetimeCount = isDefaultModel ? Number(counts[0] ?? 0) : 0;
      const dailyCount = Number(counts[isDefaultModel ? 1 : 0] ?? 0);
      logger.debug(`rate limit lifetime: ${lifetimeCount}, daily: ${dailyCount}`);
      isNew = isDefaultModel && lifetimeCount < dailyLimit * 7;
      if (isNew && dailyCount >= dailyLimit * 2 || !isNew && dailyCount >= dailyLimit) throw new FreeUsageLimitError(dict["zen.api.error.rateLimitExceeded"], retryAfter);
    },
    track: async () => {
      const pipeline = redis2.pipeline();
      pipeline.incr(dailyKey);
      pipeline.expire(dailyKey, retryAfter);
      if (isNew) pipeline.incr(lifetimeKey);
      await pipeline.exec();
    }
  };
}
function getRetryAfterDay(now) {
  return Math.ceil((864e5 - now % 864e5) / 1e3);
}
function buildYYYYMMDD(timestamp) {
  return new Date(timestamp).toISOString().replace(/[^0-9]/g, "").substring(0, 8);
}
function createRateLimiter(modelId, rateLimit, zenApiKey, request) {
  if (!zenApiKey) return;
  const dict = i18n(localeFromRequest(request));
  const LIMIT = rateLimit ?? 1e3;
  const yyyyMMddHHmm = new Date(Date.now()).toISOString().replace(/[^0-9]/g, "").substring(0, 12);
  const interval = `${modelId.substring(0, 27)}-${yyyyMMddHHmm}`;
  const redis2 = getRedis();
  const key = buildRateLimitKey("key", zenApiKey, interval);
  return {
    check: async () => {
      const count = Number((await redis2.mget([key]))[0] ?? 0);
      if (count >= LIMIT) throw new RateLimitError(dict["zen.api.error.rateLimitExceeded"], 60);
    },
    track: async () => {
      const pipeline = redis2.pipeline();
      pipeline.incr(key);
      pipeline.expire(key, 60);
      await pipeline.exec();
    }
  };
}
const IpTable = mysqlTable("ip", {
  ip: varchar("ip", {
    length: 45
  }).notNull(),
  ...timestamps,
  usage: int("usage")
}, (table) => [primaryKey({
  columns: [table.ip]
})]);
mysqlTable("ip_rate_limit", {
  ip: varchar("ip", {
    length: 45
  }).notNull(),
  interval: varchar("interval", {
    length: 10
  }).notNull(),
  count: int("count").notNull()
}, (table) => [primaryKey({
  columns: [table.ip, table.interval]
})]);
mysqlTable("key_rate_limit", {
  key: varchar("key", {
    length: 255
  }).notNull(),
  interval: varchar("interval", {
    length: 40
  }).notNull(),
  count: int("count").notNull()
}, (table) => [primaryKey({
  columns: [table.key, table.interval]
})]);
const ModelTpmRateLimitTable = mysqlTable("model_tpm_rate_limit", {
  id: varchar("id", {
    length: 255
  }).notNull(),
  interval: bigint("interval", {
    mode: "number"
  }).notNull(),
  count: int("count").notNull()
}, (table) => [primaryKey({
  columns: [table.id, table.interval]
})]);
const ModelTpsRateLimitTable = mysqlTable("model_tps_rate_limit", {
  id: varchar("id", {
    length: 255
  }).notNull(),
  interval: bigint("interval", {
    mode: "number"
  }).notNull(),
  qualify: int("qualify").notNull(),
  unqualify: int("unqualify").notNull()
}, (table) => [primaryKey({
  columns: [table.id, table.interval]
})]);
const ModelStickyProviderTable = mysqlTable("model_sticky_provider", {
  id: varchar("id", {
    length: 255
  }).notNull(),
  ...timestamps,
  providerId: varchar("provider_id", {
    length: 255
  }).notNull()
}, (table) => [primaryKey({
  columns: [table.id]
})]);
function createTrialLimiter(trialProviders, ip) {
  if (!trialProviders) return;
  if (!ip) return;
  const limit = Subscription.getFreeLimits().promoTokens;
  let _isTrial;
  return {
    check: async () => {
      const data = await Database.use((tx) => tx.select({
        usage: IpTable.usage
      }).from(IpTable).where(eq(IpTable.ip, ip)).then((rows) => rows[0]));
      _isTrial = (data?.usage ?? 0) < limit;
      return _isTrial ? trialProviders : void 0;
    },
    track: async (usageInfo) => {
      if (!_isTrial) return;
      const usage = usageInfo.inputTokens + usageInfo.outputTokens + (usageInfo.reasoningTokens ?? 0) + (usageInfo.cacheReadTokens ?? 0) + (usageInfo.cacheWrite5mTokens ?? 0) + (usageInfo.cacheWrite1hTokens ?? 0);
      await Database.use((tx) => tx.insert(IpTable).values({
        ip,
        usage
      }).onDuplicateKeyUpdate({
        set: {
          usage: sql`${IpTable.usage} + ${usage}`
        }
      }));
    }
  };
}
function createStickyTracker(modelId, stickyProvider, stickyId) {
  if (!stickyProvider) return;
  if (!stickyId) return;
  const id = `${modelId}/${stickyId}`;
  let _providerId;
  return {
    get: async () => {
      const data = await Database.use((tx) => tx.select({
        providerId: ModelStickyProviderTable.providerId
      }).from(ModelStickyProviderTable).where(eq(ModelStickyProviderTable.id, id)).limit(1));
      _providerId = data[0]?.providerId;
      return _providerId;
    },
    set: async (providerId) => {
      if (_providerId === providerId) return;
      await Database.use((tx) => tx.insert(ModelStickyProviderTable).values({
        id,
        providerId
      }).onDuplicateKeyUpdate({
        set: {
          providerId
        }
      }));
    }
  };
}
function createModelTpmLimiter(providers) {
  const ids = providers.filter((p) => p.tpmLimit).map((p) => `${p.id}/${p.model}`);
  if (ids.length === 0) return;
  const yyyyMMddHHmm = parseInt(new Date(Date.now()).toISOString().replace(/[^0-9]/g, "").substring(0, 12));
  return {
    check: async () => {
      const data = await Database.use((tx) => tx.select().from(ModelTpmRateLimitTable).where(and(inArray(ModelTpmRateLimitTable.id, ids), eq(ModelTpmRateLimitTable.interval, yyyyMMddHHmm))));
      return data.reduce((acc, curr) => {
        acc[curr.id] = curr.count;
        return acc;
      }, {});
    },
    track: async (provider, model, usageInfo) => {
      const id = `${provider}/${model}`;
      if (!ids.includes(id)) return;
      const usage = usageInfo.inputTokens;
      if (usage <= 0) return;
      await Database.use((tx) => tx.insert(ModelTpmRateLimitTable).values({
        id,
        interval: yyyyMMddHHmm,
        count: usage
      }).onDuplicateKeyUpdate({
        set: {
          count: sql`${ModelTpmRateLimitTable.count} + ${usage}`
        }
      }));
    }
  };
}
function createModelTpsLimiter(providers) {
  const tpsGoals = Object.fromEntries(providers.flatMap((p) => {
    return p.tpsGoal ? [[`${p.id}/${p.model}/${p.tpsGoal}`, p.tpsGoal]] : [];
  }));
  const ids = Object.keys(tpsGoals);
  if (ids.length === 0) return;
  const toInterval = (date) => parseInt(date.toISOString().replace(/[^0-9]/g, "").substring(0, 12));
  const now = Date.now();
  const currInterval = toInterval(new Date(now));
  const prevInterval = toInterval(new Date(now - 6e4));
  return {
    check: async () => {
      const data = await Database.use((tx) => tx.select().from(ModelTpsRateLimitTable).where(and(inArray(ModelTpsRateLimitTable.id, ids), inArray(ModelTpsRateLimitTable.interval, [currInterval, prevInterval]))));
      return data.reduce((acc, curr) => {
        const existing = acc[curr.id] ?? {
          qualify: 0,
          unqualify: 0
        };
        acc[curr.id] = {
          qualify: existing.qualify + curr.qualify,
          unqualify: existing.unqualify + curr.unqualify
        };
        return acc;
      }, {});
    },
    track: async (provider, model, tpsGoal, tsFirstByte, tsLastByte, usageInfo) => {
      if (!tpsGoal) return;
      const id = `${provider}/${model}/${tpsGoal}`;
      if (!ids.includes(id)) return;
      if (tsFirstByte <= 0 || tsLastByte <= 0) return;
      const tokens = usageInfo.outputTokens;
      if (tokens <= 10) return;
      const tps = tokens / (tsLastByte - tsFirstByte) * 1e3;
      const qualify = tps >= tpsGoal ? 1 : 0;
      const unqualify = tps < tpsGoal ? 1 : 0;
      await Database.use((tx) => tx.insert(ModelTpsRateLimitTable).values({
        id,
        interval: currInterval,
        qualify,
        unqualify
      }).onDuplicateKeyUpdate({
        set: {
          qualify: sql`${ModelTpsRateLimitTable.qualify} + ${qualify}`,
          unqualify: sql`${ModelTpsRateLimitTable.unqualify} + ${unqualify}`
        }
      }));
    }
  };
}
function createProviderBudgetTracker(providers) {
  const tracked = providers.filter((provider) => provider.budget !== void 0 && provider.budgetContribution !== void 0 && provider.budgetPriority !== void 0);
  if (tracked.length === 0) return void 0;
  const intervalAt = (date) => date.toISOString().replace(/[^0-9]/g, "").substring(0, 12);
  const now = /* @__PURE__ */ new Date();
  const currInterval = intervalAt(now);
  const prevInterval = intervalAt(new Date(now.getTime() - 6e4));
  const redis2 = getRedis();
  const key = (providerId, priority, withInterval) => buildRateLimitKey("provider-budget", `${providerId}:${priority}`, withInterval);
  const budgetByProvider = tracked.reduce((acc, provider) => {
    acc[provider.id] = provider.budget;
    return acc;
  }, {});
  const maxPriorityByProvider = tracked.reduce((acc, provider) => {
    acc[provider.id] = Math.max(acc[provider.id] ?? 0, provider.budgetPriority);
    return acc;
  }, {});
  let effectiveBudget = {};
  let spentThroughPriority = {};
  let previousSpentThroughPriority = {};
  return {
    // Returns whether a provider at a given priority still has budget headroom.
    // Priority 1 always qualifies; higher priorities qualify only while everything through
    // the current priority hasn't already filled the previous-minute adjusted
    // budget.
    check: async () => {
      const reads = Object.entries(maxPriorityByProvider).flatMap(([providerId, maxPriority]) => Array.from({
        length: maxPriority
      }, (_, index) => index + 1).flatMap((priority) => [{
        providerId,
        priority,
        interval: currInterval,
        prev: false
      }, {
        providerId,
        priority,
        interval: prevInterval,
        prev: true
      }]));
      const values = await redis2.mget(reads.map((r) => key(r.providerId, r.priority, r.interval)));
      const current = {};
      const previous = {};
      reads.forEach((r, index) => {
        const amount = Number(values[index] ?? 0);
        if (r.prev) {
          previous[r.providerId] ??= {};
          previous[r.providerId][r.priority] = amount;
          return;
        }
        current[r.providerId] ??= {};
        current[r.providerId][r.priority] = amount;
      });
      effectiveBudget = {};
      spentThroughPriority = {};
      previousSpentThroughPriority = {};
      Object.entries(maxPriorityByProvider).forEach(([providerId, maxPriority]) => {
        const providerBudget = budgetByProvider[providerId];
        if (providerBudget === void 0) return;
        const budget = centsToMicroCents(providerBudget * 100);
        let currentRunning = 0;
        let previousRunning = 0;
        effectiveBudget[providerId] = {};
        spentThroughPriority[providerId] = {};
        previousSpentThroughPriority[providerId] = {};
        Array.from({
          length: maxPriority
        }, (_, index) => index + 1).forEach((priority) => {
          currentRunning += current[providerId]?.[priority] ?? 0;
          effectiveBudget[providerId][priority] = Math.max(0, budget - previousRunning);
          previousRunning += previous[providerId]?.[priority] ?? 0;
          spentThroughPriority[providerId][priority] = currentRunning;
          previousSpentThroughPriority[providerId][priority] = previousRunning;
        });
      });
      return {
        // Priority 1 is unconditional. Higher priorities gate on the spend through
        // the current priority against the effective budget.
        qualify: (providerId, priority) => {
          if (priority <= 1) return true;
          const budget = effectiveBudget[providerId]?.[priority];
          if (budget === void 0) return false;
          const spentThroughCurrentPriority = spentThroughPriority[providerId]?.[priority] ?? 0;
          return spentThroughCurrentPriority < budget;
        },
        prefer: (providerId, priority) => {
          const providerBudget = budgetByProvider[providerId];
          if (providerBudget === void 0) return false;
          const budget = centsToMicroCents(providerBudget * 100);
          const previousUsage = previousSpentThroughPriority[providerId]?.[priority];
          if (previousUsage === void 0) return false;
          return previousUsage < budget * 0.8;
        }
      };
    },
    track: async (provider, priority, costInCent) => {
      if (priority === void 0) return;
      const config = tracked.find((item) => item.id === provider && item.budgetPriority === priority);
      if (!config) return;
      if (config.budgetContribution === void 0) return;
      const cost = centsToMicroCents(costInCent * config.budgetContribution);
      if (cost <= 0) return;
      const redisKey = key(provider, priority, currInterval);
      const pipeline = redis2.pipeline();
      pipeline.incrby(redisKey, cost);
      pipeline.expire(redisKey, 120);
      await pipeline.exec();
      logger.metric({
        "provider.budget_usage": cost,
        "provider.budget_priority": priority
      });
    }
  };
}
const HOT_WORKSPACES = /* @__PURE__ */ new Set([
  "wrk_01KJ8PX5CH50Y4YNGNS9ZR8YDC"
  // invoice
]);
const FLUSH_PROBABILITY = 1 / 100;
async function accumulateUsage(workspaceID, userID, workspaceCost, userCost) {
  const redis2 = getRedis();
  const wKey = `${Resource.App.stage}:usage:wrk:${workspaceID}`;
  const uKey = `${Resource.App.stage}:usage:usr:${workspaceID}:${userID}`;
  await Promise.all([redis2.incrby(wKey, workspaceCost), redis2.incrby(uKey, userCost)]);
  if (Math.random() > FLUSH_PROBABILITY) return null;
  const [workspaceTotal, userTotal] = await Promise.all([redis2.getdel(wKey), redis2.getdel(uKey)]);
  const workspaceFlush = Number(workspaceTotal ?? 0);
  const userFlush = Number(userTotal ?? 0);
  if (workspaceFlush === 0 && userFlush === 0) return null;
  return {
    workspaceCost: workspaceFlush,
    userCost: userFlush
  };
}
function resolve(text, params) {
  if (!params) return text;
  return text.replace(/\{\{(\w+)\}\}/g, (raw, key) => {
    const value = params[key];
    if (value === void 0 || value === null) return raw;
    return String(value);
  });
}
async function handler(input, opts) {
  const MAX_FAILOVER_RETRIES = 3;
  const MAX_RETRYABLE_STATUS_RETRIES = 3;
  const dict = i18n(localeFromRequest(input.request));
  const t = (key, params) => resolve(dict[key], params);
  const ADMIN_WORKSPACES = [
    "wrk_01K46JDFR0E75SG2Q8K172KF3Y",
    // anomaly
    "wrk_01K6W1A3VE0KMNVSCQT43BG2SX",
    // benchmark
    "wrk_01KKZDKDWCS1VTJF8QTX62DD50"
    // contributors
  ];
  try {
    const url = input.request.url;
    const body = await input.request.json();
    const model = opts.parseModel(url, body);
    const variant = opts.parseVariant(url, body);
    const isStream = opts.parseIsStream(url, body);
    const rawIp = input.request.headers.get("x-real-ip") ?? "";
    const ip = rawIp.includes(":") ? rawIp.split(":").slice(0, 4).join(":") : rawIp;
    const rawZenApiKey = opts.parseApiKey(input.request.headers);
    const zenApiKey = rawZenApiKey === "public" ? void 0 : rawZenApiKey;
    const sessionId = input.request.headers.get("x-opencode-session") ?? "";
    const requestId = input.request.headers.get("x-opencode-request") ?? "";
    const ocClient = input.request.headers.get("x-opencode-client") ?? "";
    const projectId = input.request.headers.get("x-opencode-project") ?? "";
    const userAgent = input.request.headers.get("user-agent") ?? "";
    logger.metric({
      is_stream: isStream,
      session: sessionId,
      request: requestId,
      client: ocClient,
      user_agent: userAgent,
      "model.variant": variant,
      "model.tier": opts.modelList === "full" ? "zen" : "go"
    });
    const zenData = ZenData.list(opts.modelList);
    const modelInfo = validateModel(zenData, model);
    const country = countryFromRequest(input.request);
    if (isModelCountryRestricted(modelInfo.id, country)) throw new RegionError(t("zen.api.error.countryNotAllowed"));
    const trialLimiter = createTrialLimiter(modelInfo.trialProvider, ip);
    const trialProviders = await trialLimiter?.check();
    const rateLimiter = modelInfo.allowAnonymous ? createRateLimiter$1(modelInfo.id, modelInfo.rateLimit, ip, input.request) : createRateLimiter(modelInfo.id, modelInfo.rateLimit, zenApiKey, input.request);
    await rateLimiter?.check();
    const authInfo = await authenticate(modelInfo, zenApiKey);
    if (authInfo && opts.modelList === "lite" && modelInfo.id === "muse-spark-1.2-contributor" && !authInfo.allowTraining) throw new DataPolicyError(t("zen.api.error.trainingNotAllowed", {
      consoleGoUrl: `https://openwriter.ai/workspace/${authInfo.workspaceID}/go`
    }));
    const allowedRegions = authInfo?.region ? authInfo.region : await (async () => {
      if (!authInfo) return;
      return Actor.provide("system", {
        workspaceID: authInfo.workspaceID
      }, () => Workspace.setDefaultRegion({
        country
      }));
    })();
    if (authInfo && opts.modelList === "lite" && ["deepseek-v4-flash", "deepseek-v4-pro"].includes(modelInfo.id) && !allowedRegions?.includes("cn")) throw new RegionError(t("zen.api.error.regionNotAllowed", {
      consoleGoUrl: `https://openwriter.ai/workspace/${authInfo.workspaceID}/go`
    }));
    const stickyId = sessionId ? sessionId : authInfo?.workspaceID ?? ip;
    const stickyTracker = createStickyTracker(modelInfo.id, modelInfo.stickyProvider, stickyId);
    const stickyProvider = await stickyTracker?.get();
    const billingSource = validateBilling(authInfo, modelInfo);
    logger.metric({
      source: billingSource
    });
    const modelTpmLimiter = createModelTpmLimiter(modelInfo.providers);
    const modelTpmLimits = await modelTpmLimiter?.check();
    const modelTpsLimiter = createModelTpsLimiter(modelInfo.providers);
    const modelTpsLimits = await modelTpsLimiter?.check();
    const providerBudgetTracker = createProviderBudgetTracker(modelInfo.providers.map((provider) => ({
      ...zenData.providers[provider.id],
      ...provider
    })));
    const providerBudget = await providerBudgetTracker?.check();
    const retriableRequest = async (retry = {
      excludeProviders: [],
      retryCount: 0
    }) => {
      const providerInfo2 = selectProvider(model, zenData, authInfo, modelInfo, stickyId, trialProviders, retry, stickyProvider, modelTpmLimits, modelTpsLimits, providerBudget);
      validateModelSettings(billingSource, authInfo);
      updateProviderKey(authInfo, providerInfo2);
      logger.metric({
        provider: providerInfo2.id,
        "provider.model": providerInfo2.model,
        shallowProvider: providerInfo2.id,
        "shallowProvider.model": providerInfo2.model
      });
      const startTimestamp2 = Date.now();
      const reqUrl = providerInfo2.modifyUrl(providerInfo2.api, isStream);
      const reqBody2 = JSON.stringify(providerInfo2.modifyBody({
        ...createBodyConverter(opts.format, providerInfo2.format)(body),
        model: providerInfo2.model,
        ...(() => {
          const replacer = (obj) => Object.fromEntries(Object.entries(obj).flatMap(([k, v]) => {
            if (Array.isArray(v)) return [[k, v]];
            if (typeof v === "object") return [[k, replacer(v)]];
            if (typeof v === "string") {
              if (v === "$workspace") return authInfo?.workspaceID ? [[k, authInfo.workspaceID]] : [];
              if (v === "$org") return authInfo?.workspaceID ? [[k, authInfo.workspaceID.replace("wrk_", "org_")]] : [];
              if (v === "$user") return stickyId ? [[k, stickyId]] : [];
              if (v.startsWith("$header.")) {
                const headerValue = input.request.headers.get(v.slice(8));
                return headerValue ? [[k, headerValue]] : [];
              }
            }
            return [[k, v]];
          }));
          return replacer(providerInfo2.payloadModifier ?? {});
        })()
      }));
      logger.debug("REQUEST URL: " + reqUrl);
      logger.debug("REQUEST: " + reqBody2.substring(0, 300) + "...");
      const isNewInference = providerInfo2.id.startsWith("console.") || providerInfo2.id.startsWith("console-go.") || providerInfo2.id.startsWith("inf.") || providerInfo2.id.startsWith("inf-go.");
      const res2 = await fetchWithRetryableStatus(reqUrl, {
        method: "POST",
        headers: (() => {
          const headers = new Headers(input.request.headers);
          providerInfo2.modifyHeaders(headers, providerInfo2.apiKey, stickyId);
          Object.entries(providerInfo2.headerModifier ?? {}).forEach(([k, v]) => {
            if (v === "$ip") return headers.set(k, ip);
            if (v === "$caller") return headers.set(k, stickyId);
            if (v === "$session") return headers.set(k, sessionId);
            if (v === "$model") return headers.set(k, model);
            if (v === "$request") return headers.set(k, requestId);
            if (v === "$project") return headers.set(k, projectId);
            if (v === "$workspace") {
              if (authInfo?.workspaceID) headers.set(k, authInfo.workspaceID);
              return;
            }
            if (v === "$org") {
              if (authInfo?.workspaceID) headers.set(k, authInfo.workspaceID.replace("wrk_", "org_"));
              return;
            }
            headers.set(k, v);
          });
          headers.delete("host");
          headers.delete("content-length");
          headers.delete("x-opencode-request");
          if (!isNewInference) headers.delete("x-opencode-session");
          headers.delete("x-opencode-project");
          headers.delete("x-opencode-client");
          return headers;
        })(),
        body: reqBody2,
        // Propagate caller disconnects to the upstream provider request so
        // abandoned Console requests do not leave orphaned inference work open.
        signal: input.request.signal
      }, {
        count: isNewInference ? MAX_RETRYABLE_STATUS_RETRIES : 0
      });
      if (isNewInference) {
        const resEndpointId = res2.headers.get("x-opencode-endpoint-id");
        const resEndpointModelId = res2.headers.get("x-opencode-upstream-model-id");
        if (resEndpointId && resEndpointModelId) logger.metric({
          provider: resEndpointId,
          "provider.model": resEndpointModelId
        });
      }
      if (res2.status !== 200) {
        logger.metric({
          "llm.error.code": res2.status,
          "llm.error.message": res2.statusText
        });
      }
      if (
        //!isNewInference &&
        res2.status !== 200 && // ie. 400 error is usually provider error like malformed request
        res2.status !== 400 && // ie. openai 404 error: Item with id 'msg_0ead8b004a3b165d0069436a6b6834819896da85b63b196a3f' not found.
        !(modelInfo.id.startsWith("gpt-") && res2.status === 404) && // ie. cannot change codex model providers mid-session
        modelInfo.stickyProvider !== "strict" && modelInfo.fallbackProvider && providerInfo2.id !== modelInfo.fallbackProvider
      ) {
        return retriableRequest({
          excludeProviders: [...retry.excludeProviders, providerInfo2.id],
          retryCount: retry.retryCount + 1
        });
      }
      return {
        providerInfo: providerInfo2,
        reqBody: reqBody2,
        res: res2,
        startTimestamp: startTimestamp2
      };
    };
    const {
      providerInfo,
      reqBody,
      res,
      startTimestamp
    } = await retriableRequest();
    if (res.status === 200) await stickyTracker?.set(providerInfo.id);
    const resStatus = res.status === 404 ? 400 : res.status;
    const resHeaders = new Headers();
    const keepHeaders = ["content-type", "cache-control"];
    for (const [k, v] of res.headers.entries()) {
      if (keepHeaders.includes(k.toLowerCase())) {
        resHeaders.set(k, v);
      }
    }
    logger.debug("STATUS: " + res.status + " " + res.statusText);
    if (!isStream || [400, 404, 429, 529].includes(res.status)) {
      const json = await res.json();
      await rateLimiter?.track();
      const usage = providerInfo.extractUsage(json);
      if (usage) {
        const usageInfo = providerInfo.normalizeUsage(usage);
        const costInfo = calculateCost(modelInfo, usageInfo);
        await trialLimiter?.track(usageInfo);
        await modelTpmLimiter?.track(providerInfo.id, providerInfo.model, usageInfo);
        await providerBudgetTracker?.track(providerInfo.id, providerInfo.budgetPriority, costInfo.totalCostInCent);
        await trackUsage(sessionId, billingSource, authInfo, modelInfo, providerInfo, usageInfo, costInfo);
        await reload(billingSource, authInfo, costInfo);
        json.cost = calculateOccurredCost(billingSource, costInfo);
      }
      if (res.status === 400) {
        logger.metric({
          "error.response": JSON.stringify(json)
        });
      }
      if (json.error?.message) {
        json.error.message = `Error from provider${providerInfo.displayName ? ` (${providerInfo.displayName})` : ""}: ${json.error.message}`;
      }
      const responseConverter = createResponseConverter(providerInfo.format, opts.format);
      const body2 = JSON.stringify(responseConverter(json));
      logger.metric({
        response_length: body2.length
      });
      logger.debug("RESPONSE: " + body2);
      return new Response(body2, {
        status: resStatus,
        statusText: res.statusText,
        headers: resHeaders
      });
    }
    const streamConverter = createStreamPartConverter(providerInfo.format, opts.format);
    const usageParser = providerInfo.createUsageParser();
    const binaryDecoder = providerInfo.createBinaryStreamDecoder();
    let reader;
    const stream = new ReadableStream({
      start(c) {
        reader = res.body?.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        let buffer = "";
        let responseLength = 0;
        let timestampFirstByte = 0;
        function pump() {
          return reader?.read().then(async ({
            done,
            value: rawValue
          }) => {
            if (done) {
              const timestampLastByte = Date.now();
              logger.metric({
                response_length: responseLength,
                "timestamp.last_byte": timestampLastByte
              });
              await rateLimiter?.track();
              const usage = usageParser.retrieve();
              if (usage) {
                const usageInfo = providerInfo.normalizeUsage(usage);
                const costInfo = calculateCost(modelInfo, usageInfo);
                await trialLimiter?.track(usageInfo);
                await modelTpmLimiter?.track(providerInfo.id, providerInfo.model, usageInfo);
                await modelTpsLimiter?.track(providerInfo.id, providerInfo.model, providerInfo.tpsGoal, timestampFirstByte, timestampLastByte, usageInfo);
                await providerBudgetTracker?.track(providerInfo.id, providerInfo.budgetPriority, costInfo.totalCostInCent);
                await trackUsage(sessionId, billingSource, authInfo, modelInfo, providerInfo, usageInfo, costInfo);
                await reload(billingSource, authInfo, costInfo);
                const cost = calculateOccurredCost(billingSource, costInfo);
                c.enqueue(encoder.encode(buildCostChunk(opts.format, cost)));
              }
              c.close();
              return;
            }
            if (responseLength === 0) {
              timestampFirstByte = Date.now();
              logger.metric({
                time_to_first_byte: timestampFirstByte - startTimestamp,
                "timestamp.first_byte": timestampFirstByte
              });
            }
            const value = binaryDecoder ? binaryDecoder(rawValue) : rawValue;
            if (!value) return;
            responseLength += value.length;
            buffer += decoder.decode(value, {
              stream: true
            });
            const parts = buffer.split(/\r\n\r\n|\n\n|\r\r/);
            buffer = parts.pop() ?? "";
            for (let part of parts) {
              logger.debug("PART: " + part);
              part = part.trim();
              usageParser.parse(part);
              if (providerInfo.format !== opts.format) {
                part = streamConverter(part);
                c.enqueue(encoder.encode(part + "\n\n"));
              }
            }
            if (providerInfo.format === opts.format) {
              c.enqueue(value);
            }
            return pump();
          }) || Promise.resolve();
        }
        return pump();
      },
      cancel() {
        return reader?.cancel();
      }
    });
    return new Response(stream, {
      status: resStatus,
      statusText: res.statusText,
      headers: resHeaders
    });
  } catch (error) {
    if (input.request.signal.aborted || error?.name === "AbortError") {
      logger.debug("REQUEST ABORTED BY CALLER");
      return new Response(null, {
        status: 499
      });
    }
    logger.metric({
      "error.type": error.constructor.name,
      "error.message": error.message,
      "error.cause": error.cause?.toString()
    });
    if (error.message.startsWith("Failed query")) {
      try {
        logger.metric({
          "error.cause2": JSON.stringify(error.cause)
        });
      } catch {
      }
    }
    if (error instanceof RegionError || error instanceof DataPolicyError) return new Response(JSON.stringify({
      type: "error",
      error: {
        type: error.constructor.name,
        message: error.message
      }
    }), {
      status: 403
    });
    if (error instanceof AuthError || error instanceof CreditsError || error instanceof MonthlyLimitError || error instanceof UserLimitError || error instanceof ModelError) return new Response(JSON.stringify({
      type: "error",
      error: {
        type: error.constructor.name,
        message: error.message
      }
    }), {
      status: 401
    });
    if (error instanceof RateLimitError || error instanceof FreeUsageLimitError || error instanceof GoUsageLimitError || error instanceof BlackUsageLimitError) {
      const headers = new Headers();
      if (error.retryAfter) {
        headers.set("retry-after", String(error.retryAfter));
      }
      return new Response(JSON.stringify({
        type: "error",
        error: {
          type: error.constructor.name,
          message: error.message
        },
        metadata: error instanceof GoUsageLimitError ? {
          workspace: error.workspace,
          limitName: error.limitName
        } : {}
      }), {
        status: 429,
        headers
      });
    }
    return new Response(JSON.stringify({
      type: "error",
      error: {
        type: "error",
        message: "Internal server error"
      }
    }), {
      status: 500
    });
  }
  function validateModel(zenData, reqModel) {
    if (!(reqModel in zenData.models)) throw new ModelError(t("zen.api.error.modelNotSupported", {
      model: reqModel
    }));
    const modelId = reqModel;
    const modelData = Array.isArray(zenData.models[modelId]) ? zenData.models[modelId].find((model) => opts.format === model.formatFilter) : zenData.models[modelId];
    if (!modelData) throw new ModelError(t("zen.api.error.modelFormatNotSupported", {
      model: reqModel,
      format: opts.format
    }));
    if (modelData.trialEnded) throw new ModelError(`${t("zen.api.error.trialEnded", {
      model: modelData.name,
      link: "https://openwriter.ai/go"
    })}`);
    logger.metric({
      model: modelId
    });
    return {
      id: modelId,
      ...modelData
    };
  }
  function selectProvider(reqModel, zenData, authInfo, modelInfo, stickyId, trialProviders, retry, stickyProviderId, modelTpmLimits, modelTpsLimits, providerBudget) {
    const modelProvider = (() => {
      if (authInfo?.provider?.credentials) {
        return modelInfo.providers.find((provider2) => provider2.id === modelInfo.byokProvider);
      }
      let allProviders = modelInfo.providers.filter((provider2) => !provider2.disabled);
      if (trialProviders) {
        allProviders = allProviders.map((provider2) => ({
          ...provider2,
          priority: trialProviders.includes(provider2.id) ? 0 : provider2.priority
        }));
      }
      const fallbackProvider = allProviders.find((provider2) => provider2.id === modelInfo.fallbackProvider);
      if (retry.retryCount === MAX_FAILOVER_RETRIES) return fallbackProvider;
      let topPriority = Infinity;
      const providers = allProviders.filter((provider2) => provider2.weight !== 0).filter((provider2) => !retry.excludeProviders.includes(provider2.id)).filter((provider2) => {
        if (provider2.budgetPriority === void 0) return true;
        if (!providerBudget) return true;
        return providerBudget.qualify(provider2.id, provider2.budgetPriority);
      }).filter((provider2) => {
        if (!provider2.tpmLimit) return true;
        const usage = modelTpmLimits?.[`${provider2.id}/${provider2.model}`] ?? 0;
        return usage < provider2.tpmLimit * 1e6;
      }).filter((provider2) => {
        if (!provider2.tpsGoal) return true;
        const tps = modelTpsLimits?.[`${provider2.id}/${provider2.model}/${provider2.tpsGoal}`] ?? {
          qualify: 0,
          unqualify: 0
        };
        const isLowTps = tps.qualify + tps.unqualify > 10 && tps.qualify < tps.unqualify;
        return !isLowTps;
      }).map((provider2) => {
        topPriority = Math.min(topPriority, provider2.priority);
        return provider2;
      }).filter((p) => p.priority <= topPriority).flatMap((provider2) => Array(provider2.weight).fill(provider2));
      let h = 0;
      const l = stickyId.length;
      for (let i = l - 4; i < l; i++) {
        h = h * 31 + stickyId.charCodeAt(i) | 0;
      }
      const index = (h >>> 0) % providers.length;
      const provider = providers[index || 0] ?? fallbackProvider;
      if (!stickyProviderId) return provider;
      const stickProvider = allProviders.find((provider2) => provider2.id === stickyProviderId);
      if (!stickProvider) return provider;
      const preferBudgetProvider = provider.budgetPriority !== void 0 && providerBudget?.prefer(provider.id, provider.budgetPriority);
      const preferTpsProvider = (() => {
        if (!provider.tpsGoal) return false;
        const tps = modelTpsLimits?.[`${provider.id}/${provider.model}/${provider.tpsGoal}`] ?? {
          qualify: 0,
          unqualify: 0
        };
        return tps.qualify > tps.unqualify * 3;
      })();
      if (!preferBudgetProvider && !preferTpsProvider) return stickProvider;
      return provider;
    })();
    if (!modelProvider) throw new ModelError(t("zen.api.error.noProviderAvailable"));
    if (!(modelProvider.id in zenData.providers)) throw new ModelError(t("zen.api.error.providerNotSupported", {
      provider: modelProvider.id
    }));
    return {
      ...modelProvider,
      ...zenData.providers[modelProvider.id],
      ...(() => {
        const providerProps = zenData.providers[modelProvider.id];
        const format = providerProps.format;
        const opts2 = {
          reqModel,
          providerModel: modelProvider.model,
          adjustCacheUsage: providerProps.adjustCacheUsage,
          workspaceID: authInfo?.workspaceID
        };
        if (format === "anthropic") return anthropicHelper(opts2);
        if (format === "google") return googleHelper(opts2);
        if (format === "openai") return openaiHelper(opts2);
        return oaCompatHelper(opts2);
      })()
    };
  }
  async function authenticate(modelInfo, zenApiKey) {
    if (!zenApiKey) {
      if (modelInfo.allowAnonymous) return;
      throw new AuthError(t("zen.api.error.missingApiKey"));
    }
    const data = await Database.use((tx) => tx.select({
      apiKey: KeyTable.id,
      workspace: {
        id: WorkspaceTable.id,
        region: WorkspaceTable.region,
        allowTraining: WorkspaceTable.allow_training,
        isBlocked: WorkspaceTable.is_blocked,
        isFlaggedByAnthropic: WorkspaceTable.is_flagged_by_anthropic,
        isFlaggedByOpenAI: WorkspaceTable.is_flagged_by_openai
      },
      billing: {
        balance: BillingTable.balance,
        paymentMethodID: BillingTable.paymentMethodID,
        monthlyLimit: BillingTable.monthlyLimit,
        monthlyUsage: BillingTable.monthlyUsage,
        timeMonthlyUsageUpdated: BillingTable.timeMonthlyUsageUpdated,
        reloadTrigger: BillingTable.reloadTrigger,
        timeReloadLockedTill: BillingTable.timeReloadLockedTill,
        subscription: BillingTable.subscription,
        lite: BillingTable.lite
      },
      user: {
        id: UserTable.id,
        monthlyLimit: UserTable.monthlyLimit,
        monthlyUsage: UserTable.monthlyUsage,
        timeMonthlyUsageUpdated: UserTable.timeMonthlyUsageUpdated
      },
      black: {
        id: SubscriptionTable.id,
        rollingUsage: SubscriptionTable.rollingUsage,
        fixedUsage: SubscriptionTable.fixedUsage,
        timeRollingUpdated: SubscriptionTable.timeRollingUpdated,
        timeFixedUpdated: SubscriptionTable.timeFixedUpdated
      },
      lite: {
        id: LiteTable.id,
        timeCreated: LiteTable.timeCreated,
        rollingUsage: LiteTable.rollingUsage,
        weeklyUsage: LiteTable.weeklyUsage,
        monthlyUsage: LiteTable.monthlyUsage,
        timeRollingUpdated: LiteTable.timeRollingUpdated,
        timeWeeklyUpdated: LiteTable.timeWeeklyUpdated,
        timeMonthlyUpdated: LiteTable.timeMonthlyUpdated
      },
      provider: {
        credentials: ProviderTable.credentials
      },
      timeDisabled: ModelTable.timeCreated
    }).from(KeyTable).innerJoin(WorkspaceTable, eq(WorkspaceTable.id, KeyTable.workspaceID)).innerJoin(BillingTable, eq(BillingTable.workspaceID, KeyTable.workspaceID)).innerJoin(UserTable, and(eq(UserTable.workspaceID, KeyTable.workspaceID), eq(UserTable.id, KeyTable.userID))).leftJoin(ModelTable, and(eq(ModelTable.workspaceID, KeyTable.workspaceID), eq(ModelTable.model, modelInfo.id))).leftJoin(ProviderTable, modelInfo.byokProvider ? and(eq(ProviderTable.workspaceID, KeyTable.workspaceID), eq(ProviderTable.provider, modelInfo.byokProvider)) : sql`false`).leftJoin(SubscriptionTable, and(eq(SubscriptionTable.workspaceID, KeyTable.workspaceID), eq(SubscriptionTable.userID, KeyTable.userID), isNull(SubscriptionTable.timeDeleted))).leftJoin(LiteTable, and(eq(LiteTable.workspaceID, KeyTable.workspaceID), eq(LiteTable.userID, KeyTable.userID), isNull(LiteTable.timeDeleted))).where(and(eq(KeyTable.key, zenApiKey), isNull(KeyTable.timeDeleted))).then((rows) => rows[0]));
    if (!data) throw new AuthError(t("zen.api.error.invalidApiKey"));
    if (data.workspace.isBlocked || data.workspace.isFlaggedByAnthropic && modelInfo.id.startsWith("claude-") || data.workspace.isFlaggedByOpenAI && modelInfo.id.startsWith("gpt-")) throw new AuthError(t("zen.api.error.requestBlockedByUpstreamProvider"));
    if (modelInfo.id.startsWith("alpha-") && Resource.App.stage === "production" && !ADMIN_WORKSPACES.includes(data.workspace.id)) throw new AuthError(t("zen.api.error.modelNotSupported", {
      model: modelInfo.id
    }));
    logger.metric({
      api_key: data.apiKey,
      workspace: data.workspace.id,
      user_id: data.user.id,
      ...(() => {
        if (data.billing.subscription) return {
          subscription: data.billing.subscription.plan
        };
        if (data.billing.lite) return {
          subscription: "lite"
        };
        return {};
      })()
    });
    return {
      apiKeyId: data.apiKey,
      workspaceID: data.workspace.id,
      region: data.workspace.region,
      allowTraining: data.workspace.allowTraining ?? false,
      billing: data.billing,
      user: data.user,
      black: data.black,
      lite: data.lite,
      provider: data.provider,
      isFree: ADMIN_WORKSPACES.includes(data.workspace.id),
      isDisabled: !!data.timeDisabled
    };
  }
  function validateBilling(authInfo, modelInfo) {
    if (!authInfo) return "anonymous";
    if (authInfo.provider?.credentials) return "byok";
    if (authInfo.isFree) return "free";
    if (modelInfo.allowAnonymous) return "free";
    const formatRetryTime = (seconds) => {
      const days = Math.floor(seconds / 86400);
      if (days >= 1) return `${days} day${days > 1 ? "s" : ""}`;
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.ceil(seconds % 3600 / 60);
      if (hours >= 1) return `${hours}hr ${minutes}min`;
      return `${minutes}min`;
    };
    if (authInfo.billing.subscription && authInfo.black) {
      try {
        const sub = authInfo.black;
        const plan = authInfo.billing.subscription.plan;
        if (sub.fixedUsage && sub.timeFixedUpdated) {
          const blackData = BlackData.getLimits({
            plan
          });
          const result = Subscription.analyzeWeeklyUsage({
            limit: blackData.fixedLimit,
            usage: sub.fixedUsage,
            timeUpdated: sub.timeFixedUpdated
          });
          if (result.status === "rate-limited") throw new BlackUsageLimitError(t("zen.api.error.subscriptionQuotaExceeded", {
            retryIn: formatRetryTime(result.resetInSec)
          }), result.resetInSec);
        }
        if (sub.rollingUsage && sub.timeRollingUpdated) {
          const blackData = BlackData.getLimits({
            plan
          });
          const result = Subscription.analyzeRollingUsage({
            limit: blackData.rollingLimit,
            window: blackData.rollingWindow,
            usage: sub.rollingUsage,
            timeUpdated: sub.timeRollingUpdated
          });
          if (result.status === "rate-limited") throw new BlackUsageLimitError(t("zen.api.error.subscriptionQuotaExceeded", {
            retryIn: formatRetryTime(result.resetInSec)
          }), result.resetInSec);
        }
        return "subscription";
      } catch (e) {
        if (!authInfo.billing.subscription.useBalance) throw e;
      }
    }
    if (opts.modelList === "lite" && authInfo.billing.lite && authInfo.lite) {
      try {
        const consoleGoUrl = `https://openwriter.ai/workspace/${authInfo.workspaceID}/go`;
        const sub = authInfo.lite;
        const liteData = LiteData.getLimits();
        if (sub.weeklyUsage && sub.timeWeeklyUpdated) {
          const result = Subscription.analyzeWeeklyUsage({
            limit: liteData.weeklyLimit,
            usage: sub.weeklyUsage,
            timeUpdated: sub.timeWeeklyUpdated
          });
          if (result.status === "rate-limited") throw new GoUsageLimitError(t("zen.api.error.goSubscriptionWeeklyLimitExceeded", {
            retryIn: formatRetryTime(result.resetInSec),
            consoleGoUrl
          }), authInfo.workspaceID, "weekly", result.resetInSec);
        }
        if (sub.monthlyUsage && sub.timeMonthlyUpdated) {
          const result = Subscription.analyzeMonthlyUsage({
            limit: liteData.monthlyLimit,
            usage: sub.monthlyUsage,
            timeUpdated: sub.timeMonthlyUpdated,
            timeSubscribed: sub.timeCreated
          });
          if (result.status === "rate-limited") throw new GoUsageLimitError(t("zen.api.error.goSubscriptionMonthlyLimitExceeded", {
            retryIn: formatRetryTime(result.resetInSec),
            consoleGoUrl
          }), authInfo.workspaceID, "monthly", result.resetInSec);
        }
        if (sub.rollingUsage && sub.timeRollingUpdated) {
          const result = Subscription.analyzeRollingUsage({
            limit: liteData.rollingLimit,
            window: liteData.rollingWindow,
            usage: sub.rollingUsage,
            timeUpdated: sub.timeRollingUpdated
          });
          if (result.status === "rate-limited") throw new GoUsageLimitError(t("zen.api.error.goSubscriptionRollingLimitExceeded", {
            retryIn: formatRetryTime(result.resetInSec),
            consoleGoUrl
          }), authInfo.workspaceID, "5 hour", result.resetInSec);
        }
        return "lite";
      } catch (e) {
        if (!authInfo.billing.lite.useBalance) throw e;
      }
    }
    const billing = authInfo.billing;
    const billingUrl = `https://openwriter.ai/workspace/${authInfo.workspaceID}/billing`;
    const membersUrl = `https://openwriter.ai/workspace/${authInfo.workspaceID}/members`;
    if (!billing.paymentMethodID && billing.balance <= 0) throw new CreditsError(t("zen.api.error.noPaymentMethod", {
      billingUrl
    }));
    if (billing.balance <= 0) throw new CreditsError(t("zen.api.error.insufficientBalance", {
      billingUrl
    }));
    const now = /* @__PURE__ */ new Date();
    const currentYear = now.getUTCFullYear();
    const currentMonth = now.getUTCMonth();
    if (billing.monthlyLimit && billing.monthlyUsage && billing.timeMonthlyUsageUpdated && billing.monthlyUsage >= centsToMicroCents(billing.monthlyLimit * 100) && currentYear === billing.timeMonthlyUsageUpdated.getUTCFullYear() && currentMonth === billing.timeMonthlyUsageUpdated.getUTCMonth()) throw new MonthlyLimitError(t("zen.api.error.workspaceMonthlyLimitReached", {
      amount: billing.monthlyLimit,
      billingUrl
    }));
    if (authInfo.user.monthlyLimit && authInfo.user.monthlyUsage && authInfo.user.timeMonthlyUsageUpdated && authInfo.user.monthlyUsage >= centsToMicroCents(authInfo.user.monthlyLimit * 100) && currentYear === authInfo.user.timeMonthlyUsageUpdated.getUTCFullYear() && currentMonth === authInfo.user.timeMonthlyUsageUpdated.getUTCMonth()) throw new UserLimitError(t("zen.api.error.userMonthlyLimitReached", {
      amount: authInfo.user.monthlyLimit,
      membersUrl
    }));
    return "balance";
  }
  function validateModelSettings(billingSource, authInfo) {
    if (billingSource === "lite") return;
    if (billingSource === "anonymous") return;
    if (authInfo.isDisabled) throw new ModelError(t("zen.api.error.modelDisabled"));
  }
  function updateProviderKey(authInfo, providerInfo) {
    if (!authInfo?.provider?.credentials) return;
    providerInfo.apiKey = authInfo.provider.credentials;
  }
  async function fetchWithRetryableStatus(url, options, retry = {
    count: 0
  }) {
    const res = await fetch(url, options);
    if ([429, 529].includes(res.status) && retry.count < MAX_RETRYABLE_STATUS_RETRIES) {
      await new Promise((resolve2) => setTimeout(resolve2, Math.pow(2, retry.count) * 500));
      return fetchWithRetryableStatus(url, options, {
        count: retry.count + 1
      });
    }
    return res;
  }
  function calculateCost(modelInfo, usageInfo) {
    const {
      inputTokens,
      outputTokens,
      reasoningTokens,
      cacheReadTokens,
      cacheWrite5mTokens,
      cacheWrite1hTokens
    } = usageInfo;
    const hour = (/* @__PURE__ */ new Date()).getUTCHours();
    const modelCost = modelInfo.costPeak && (hour >= 1 && hour < 4 || hour >= 6 && hour < 10) ? modelInfo.costPeak : modelInfo.cost200K && inputTokens + (cacheReadTokens ?? 0) + (cacheWrite5mTokens ?? 0) + (cacheWrite1hTokens ?? 0) > 2e5 ? modelInfo.cost200K : modelInfo.cost;
    const inputCost = modelCost.input * inputTokens * 100;
    const outputCost = modelCost.output * outputTokens * 100;
    const cacheReadCost = (() => {
      if (!cacheReadTokens) return void 0;
      if (!modelCost.cacheRead) return void 0;
      return modelCost.cacheRead * cacheReadTokens * 100;
    })();
    const cacheWrite5mCost = (() => {
      if (!cacheWrite5mTokens) return void 0;
      if (!modelCost.cacheWrite5m) return void 0;
      return modelCost.cacheWrite5m * cacheWrite5mTokens * 100;
    })();
    const cacheWrite1hCost = (() => {
      if (!cacheWrite1hTokens) return void 0;
      if (!modelCost.cacheWrite1h) return void 0;
      return modelCost.cacheWrite1h * cacheWrite1hTokens * 100;
    })();
    const totalCostInCent = inputCost + outputCost + (cacheReadCost ?? 0) + (cacheWrite5mCost ?? 0) + (cacheWrite1hCost ?? 0);
    return {
      totalCostInCent,
      inputCost,
      outputCost,
      cacheReadCost,
      cacheWrite5mCost,
      cacheWrite1hCost
    };
  }
  function calculateOccurredCost(billingSource, costInfo) {
    return billingSource === "balance" ? (costInfo.totalCostInCent / 100).toFixed(8) : "0";
  }
  async function trackUsage(sessionId, billingSource, authInfo, modelInfo, providerInfo, usageInfo, costInfo) {
    const {
      inputTokens,
      outputTokens,
      reasoningTokens,
      cacheReadTokens,
      cacheWrite5mTokens,
      cacheWrite1hTokens
    } = usageInfo;
    const {
      totalCostInCent,
      inputCost,
      outputCost,
      cacheReadCost,
      cacheWrite5mCost,
      cacheWrite1hCost
    } = costInfo;
    logger.metric({
      "tokens.input": inputTokens,
      "tokens.output": outputTokens,
      "tokens.reasoning": reasoningTokens,
      "tokens.cache_read": cacheReadTokens,
      "tokens.cache_write_5m": cacheWrite5mTokens,
      "tokens.cache_write_1h": cacheWrite1hTokens,
      "cost.input.microcents": centsToMicroCents(inputCost),
      "cost.output.microcents": centsToMicroCents(outputCost),
      "cost.cache_read.microcents": cacheReadCost ? centsToMicroCents(cacheReadCost) : void 0,
      "cost.cache_write.microcents": cacheWrite5mCost ? centsToMicroCents(cacheWrite5mCost) : void 0,
      "cost.total.microcents": centsToMicroCents(totalCostInCent),
      // deprecated - remove after May 20, 2026
      "cost.input": Math.round(inputCost),
      "cost.output": Math.round(outputCost),
      "cost.cache_read": cacheReadCost ? Math.round(cacheReadCost) : void 0,
      "cost.cache_write_5m": cacheWrite5mCost ? Math.round(cacheWrite5mCost) : void 0,
      "cost.cache_write_1h": cacheWrite1hCost ? Math.round(cacheWrite1hCost) : void 0,
      "cost.total": Math.round(totalCostInCent)
    });
    if (billingSource === "anonymous") return;
    authInfo = authInfo;
    const cost = centsToMicroCents(totalCostInCent);
    const balanceFlush = await (async () => {
      if (billingSource !== "subscription" && billingSource !== "lite" && HOT_WORKSPACES.has(authInfo.workspaceID)) {
        const workspaceCost = billingSource === "free" || billingSource === "byok" ? 0 : cost;
        const flush = await accumulateUsage(authInfo.workspaceID, authInfo.user.id, workspaceCost, cost);
        return {
          batched: true,
          flush
        };
      }
      return {
        batched: false,
        flush: null
      };
    })();
    await Database.use((db) => Promise.all([db.insert(UsageTable).values({
      workspaceID: authInfo.workspaceID,
      id: Identifier.create("usage"),
      model: modelInfo.id,
      provider: providerInfo.id,
      inputTokens,
      outputTokens,
      reasoningTokens,
      cacheReadTokens,
      cacheWrite5mTokens,
      cacheWrite1hTokens,
      cost,
      keyID: authInfo.apiKeyId,
      sessionID: sessionId.substring(0, 30),
      enrichment: (() => {
        if (billingSource === "subscription") return {
          plan: "sub"
        };
        if (billingSource === "byok") return {
          plan: "byok"
        };
        if (billingSource === "lite") return {
          plan: "lite"
        };
        return void 0;
      })()
    }), ...(() => {
      if (billingSource === "subscription") {
        const plan = authInfo.billing.subscription.plan;
        const black = BlackData.getLimits({
          plan
        });
        const week = getWeekBounds(/* @__PURE__ */ new Date());
        const rollingWindowSeconds = black.rollingWindow * 3600;
        return [db.update(SubscriptionTable).set({
          fixedUsage: sql`
              CASE
                WHEN ${SubscriptionTable.timeFixedUpdated} >= ${week.start} THEN ${SubscriptionTable.fixedUsage} + ${cost}
                ELSE ${cost}
              END
            `,
          timeFixedUpdated: sql`now()`,
          rollingUsage: sql`
              CASE
                WHEN UNIX_TIMESTAMP(${SubscriptionTable.timeRollingUpdated}) >= UNIX_TIMESTAMP(now()) - ${rollingWindowSeconds} THEN ${SubscriptionTable.rollingUsage} + ${cost}
                ELSE ${cost}
              END
            `,
          timeRollingUpdated: sql`
              CASE
                WHEN UNIX_TIMESTAMP(${SubscriptionTable.timeRollingUpdated}) >= UNIX_TIMESTAMP(now()) - ${rollingWindowSeconds} THEN ${SubscriptionTable.timeRollingUpdated}
                ELSE now()
              END
            `
        }).where(and(eq(SubscriptionTable.workspaceID, authInfo.workspaceID), eq(SubscriptionTable.userID, authInfo.user.id)))];
      }
      if (billingSource === "lite") {
        const lite = LiteData.getLimits();
        const week = getWeekBounds(/* @__PURE__ */ new Date());
        const month = getMonthlyBounds(/* @__PURE__ */ new Date(), authInfo.lite.timeCreated);
        const rollingWindowSeconds = lite.rollingWindow * 3600;
        const quotaCost = Math.round(cost * modelInfo.costMultiplier);
        return [db.update(LiteTable).set({
          monthlyUsage: sql`
              CASE
                WHEN ${LiteTable.timeMonthlyUpdated} >= ${month.start} THEN ${LiteTable.monthlyUsage} + ${quotaCost}
                ELSE ${quotaCost}
              END
            `,
          timeMonthlyUpdated: sql`now()`,
          weeklyUsage: sql`
              CASE
                WHEN ${LiteTable.timeWeeklyUpdated} >= ${week.start} THEN ${LiteTable.weeklyUsage} + ${quotaCost}
                ELSE ${quotaCost}
              END
            `,
          timeWeeklyUpdated: sql`now()`,
          rollingUsage: sql`
              CASE
                WHEN UNIX_TIMESTAMP(${LiteTable.timeRollingUpdated}) >= UNIX_TIMESTAMP(now()) - ${rollingWindowSeconds} THEN ${LiteTable.rollingUsage} + ${quotaCost}
                ELSE ${quotaCost}
              END
            `,
          timeRollingUpdated: sql`
              CASE
                WHEN UNIX_TIMESTAMP(${LiteTable.timeRollingUpdated}) >= UNIX_TIMESTAMP(now()) - ${rollingWindowSeconds} THEN ${LiteTable.timeRollingUpdated}
                ELSE now()
              END
            `
        }).where(and(eq(LiteTable.workspaceID, authInfo.workspaceID), eq(LiteTable.userID, authInfo.user.id)))];
      }
      if (balanceFlush.batched && !balanceFlush.flush) return [];
      const workspaceDelta = balanceFlush.flush?.workspaceCost ?? cost;
      const userDelta = balanceFlush.flush?.userCost ?? cost;
      const balanceDelta = billingSource === "free" || billingSource === "byok" ? 0 : workspaceDelta;
      return [db.update(BillingTable).set({
        balance: sql`${BillingTable.balance} - ${balanceDelta}`,
        monthlyUsage: sql`
              CASE
                WHEN MONTH(${BillingTable.timeMonthlyUsageUpdated}) = MONTH(now()) AND YEAR(${BillingTable.timeMonthlyUsageUpdated}) = YEAR(now()) THEN ${BillingTable.monthlyUsage} + ${workspaceDelta}
                ELSE ${workspaceDelta}
              END
            `,
        timeMonthlyUsageUpdated: sql`now()`
      }).where(eq(BillingTable.workspaceID, authInfo.workspaceID)), db.update(UserTable).set({
        monthlyUsage: sql`
              CASE
                WHEN MONTH(${UserTable.timeMonthlyUsageUpdated}) = MONTH(now()) AND YEAR(${UserTable.timeMonthlyUsageUpdated}) = YEAR(now()) THEN ${UserTable.monthlyUsage} + ${userDelta}
                ELSE ${userDelta}
              END
            `,
        timeMonthlyUsageUpdated: sql`now()`
      }).where(and(eq(UserTable.workspaceID, authInfo.workspaceID), eq(UserTable.id, authInfo.user.id)))];
    })()]));
    return {
      costInMicroCents: cost
    };
  }
  async function reload(billingSource, authInfo, costInfo) {
    if (billingSource !== "balance") return;
    authInfo = authInfo;
    const reloadTrigger = centsToMicroCents((authInfo.billing.reloadTrigger ?? Billing.RELOAD_TRIGGER) * 100);
    if (authInfo.billing.balance - costInfo.totalCostInCent >= reloadTrigger) return;
    if (authInfo.billing.timeReloadLockedTill && authInfo.billing.timeReloadLockedTill > /* @__PURE__ */ new Date()) return;
    const lock = await Database.use((tx) => tx.update(BillingTable).set({
      timeReloadLockedTill: sql`now() + interval 1 minute`
    }).where(and(eq(BillingTable.workspaceID, authInfo.workspaceID), eq(BillingTable.reload, true), lt(BillingTable.balance, reloadTrigger), or$1(isNull(BillingTable.timeReloadLockedTill), lt(BillingTable.timeReloadLockedTill, sql`now()`)))));
    if (lock.rowsAffected === 0) return;
    await Actor.provide("system", {
      workspaceID: authInfo.workspaceID
    }, async () => {
      await Billing.reload();
    });
  }
}
function parseAnthropicVariant(body) {
  const effort = body.effort ?? body.output_config?.effort ?? body.outputConfig?.effort ?? body.thinking?.effort;
  if (effort) return effort;
  const budget = body.thinking?.budget_tokens ?? body.thinking?.budgetTokens;
  if (body.thinking?.type !== "enabled" || typeof budget !== "number") return void 0;
  return budget > 16e3 ? "max" : "high";
}
function parseGoogleVariant(body) {
  const thinkingConfig = body.generationConfig?.thinkingConfig ?? body.thinkingConfig;
  if (thinkingConfig?.thinkingLevel) return thinkingConfig.thinkingLevel;
  const budget = thinkingConfig?.thinkingBudget ?? thinkingConfig?.thinking_budget;
  if (typeof budget !== "number" || budget <= 0) return void 0;
  return budget > 16e3 ? "max" : "high";
}
function parseOpenAiVariant(body) {
  return body.reasoningEffort ?? body.reasoning_effort ?? body.reasoning?.effort;
}
export {
  parseGoogleVariant as a,
  parseOpenAiVariant as b,
  handler as h,
  parseAnthropicVariant as p
};
