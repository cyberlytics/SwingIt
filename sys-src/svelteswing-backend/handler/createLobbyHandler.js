import { connection } from "../db/db.js";

function generateRandomCode(length = 6) {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += letters.charAt(Math.floor(Math.random() * letters.length));
  }
  return result;
}

function generateUniqueCode() {
  let foundUnique = false;
  let code;

  while (!foundUnique) {
    code = generateRandomCode();
    const rows = connection.query('SELECT 1 FROM lobby WHERE code = ?', [code]);
    foundUnique = rows.length === 0;
  }

  return code;
}

export function createLobbyHandler(req, res) {
  const { name } = req.body || {};

  console.log("createLobbyHandler body:", req.body);

  // basic validation
  if (!name) {
    return res.status(400).json({ error: "Request has no body." });
  }

  if (typeof name !== "string" || name.trim() === "" || name.length > 255) {
    return res.status(400).json({ error: "Invalid or missing name." });
  }

  // generate a unique code for the lobby
  const code = generateUniqueCode();

  const ownerId = 1;
  // TODO: replace with user id from session

  // insert the new lobby and get the inserted id
  connection.query('INSERT INTO lobby (name, code, owner) VALUES (?, ?, ?)', [name, code, ownerId], (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Cannot create lobby", error: err });
      }
      
      const lobbyId = result.insertId;

      // add user to the lobby
      connection.query('INSERT INTO lobby_user (lobby_id, user_id) VALUES (?, ?)', [lobbyId, ownerId], (err) => {
        if (err) {
          return res.status(500).json({ message: "Cannot add user to lobby", error: err });
        }
        
        return res.status(200).json({ id: lobbyId, code: code });
      });
    }
  );
}