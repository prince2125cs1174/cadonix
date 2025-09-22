const express = require('express');
const router = express.Router();

const revisions = [];

router.put('/api/revisions/:id/release', (req, res) => {
    const revisionId = parseInt(req.params.id, 10);

    const revision = revisions.find(r => r.id === revisionId);
    if(!revision){
        return res.status(404).json({msg: 'Revision not found'});
    }
    
    revision.status = "Released";

    res.json(revision);
});

module.exports = router;