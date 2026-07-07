const bcrypt = require('bcrypt');

bcrypt.compare('John@1234', '$2b$10$u/hkJjQWLTAJmN8C.8gmC.q7GJDp6523Szt2dtwBmh/MgmnW1Njga')
    .then(result => console.log('Match:', result));

    