import { io } from 'socket.io-client';

const SERVER_URL =  'http://localhost:4000';

class SocketManager {
  constructor() {
    this.socket = null;
    this.queue = [];
  }

  connect() {
    if (this.socket && this.socket.connected) return this.socket;
    this.socket = io(SERVER_URL, { autoConnect: true });
    // replay once-per-connection listeners in queue if needed
    return this.socket;
  }

  emit(event, payload) {
    if (!this.socket) this.connect();
    this.socket.emit(event, payload);
  }

  on(event, cb) {
    if (!this.socket) this.connect();
    this.socket.on(event, cb);
  }

  once(event, cb) {
    if (!this.socket) this.connect();
    this.socket.once(event, cb);
  }

  off(event, cb) {
    if (!this.socket) return;
    if (event) this.socket.off(event, cb);
    else this.socket.removeAllListeners();
  }
}

const instance = new SocketManager();
export default instance;