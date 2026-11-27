const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const seed = {
  users: [],
  courses: [
    {id:'course-web',title:'Full-Stack Web Development',description:'Build modern web applications with HTML, CSS, JavaScript, React and Node.js.',category:'Development',difficulty:'Beginner',instructor:'VertexLearn Academy',lessons:[{id:'w1',title:'Web foundations',minutes:18,content:'HTML structures web pages. CSS controls presentation. JavaScript adds behaviour to a page.'},{id:'w2',title:'JavaScript essentials',minutes:24,content:'Variables store values. Functions group reusable logic. Arrays and objects organise data.'},{id:'w3',title:'React fundamentals',minutes:28,content:'React builds interfaces from reusable components. Props pass data and state stores changing values.'}],quiz:[{q:'Which technology structures a web page?',options:['HTML','CSS','SQL'],answer:0,explanation:'HTML provides the structure and meaning of web content.'},{q:'What does React use to build interfaces?',options:['Tables only','Reusable components','Database triggers'],answer:1,explanation:'React interfaces are composed from reusable components.'}]},
    {id:'course-python',title:'Python Programming Essentials',description:'Learn Python syntax, data structures, functions and practical problem solving.',category:'Programming',difficulty:'Beginner',instructor:'VertexLearn Academy',lessons:[{id:'p1',title:'Python basics',minutes:20,content:'Python is a readable general-purpose language. Variables refer to values and indentation defines code blocks.'},{id:'p2',title:'Collections and functions',minutes:25,content:'Lists are ordered and mutable. Dictionaries map keys to values. Functions package reusable behaviour.'}],quiz:[{q:'Which collection stores key-value pairs?',options:['List','Dictionary','Tuple'],answer:1,explanation:'A Python dictionary stores key-value pairs.'}]},
    {id:'course-data',title:'Data Analytics with SQL',description:'Query, filter and analyse relational data using practical SQL examples.',category:'Data',difficulty:'Intermediate',instructor:'VertexLearn Academy',lessons:[{id:'d1',title:'Relational data',minutes:17,content:'Relational databases organise information in tables. Rows represent records and columns represent attributes.'},{id:'d2',title:'SQL queries',minutes:26,content:'SELECT chooses columns, FROM chooses a table, WHERE filters rows, and GROUP BY aggregates records.'}],quiz:[{q:'Which SQL clause filters rows?',options:['ORDER BY','WHERE','SELECT'],answer:1,explanation:'WHERE applies conditions to rows.'}]}
  ], enrollments: [], submissions: [], messages: []
};
function ensure(){fs.mkdirSync(DATA_DIR,{recursive:true});if(!fs.existsSync(DB_FILE))fs.writeFileSync(DB_FILE,JSON.stringify(seed,null,2));}
function read(){ensure();return JSON.parse(fs.readFileSync(DB_FILE,'utf8'));}
function write(db){ensure();fs.writeFileSync(DB_FILE,JSON.stringify(db,null,2));}
function hashPassword(password,salt=crypto.randomBytes(16).toString('hex')){const hash=crypto.scryptSync(password,salt,64).toString('hex');return `${salt}:${hash}`;}
function verifyPassword(password,stored){const [salt,hash]=String(stored||'').split(':');if(!salt||!hash)return false;const actual=crypto.scryptSync(password,salt,64);return crypto.timingSafeEqual(actual,Buffer.from(hash,'hex'));}
function publicUser(u){return {id:u.id,name:u.name,email:u.email,role:u.role};}
module.exports={read,write,hashPassword,verifyPassword,publicUser};
