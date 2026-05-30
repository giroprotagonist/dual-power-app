const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const crypto = require('crypto');

const app = express();
const port = process.env.PORT || 3000;
const domain = process.env.DOMAIN || `localhost:${port}`;

app.use(bodyParser.json({ type: 'application/activity+json' }));
app.use(bodyParser.json());

// Mock database for the "Space" Actor
const actor = {
    "@context": [
        "https://www.w3.org/ns/activitystreams",
        "https://w3id.org/security/v1"
    ],
    "id": `https://${domain}/actor`,
    "type": "Organization",
    "preferredUsername": "dual-power-space",
    "name": "Local Dual Power Space",
    "summary": "A local resource sharing hub.",
    "inbox": `https://${domain}/inbox`,
    "outbox": `https://${domain}/outbox`,
    "publicKey": {
        "id": `https://${domain}/actor#main-key`,
        "owner": `https://${domain}/actor`,
        "publicKeyPem": "-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----" // This would be a real key in production
    }
};

// WebFinger support (how people find the actor)
app.get('/.well-known/webfinger', (req, res) => {
    const resource = req.query.resource;
    if (resource === `acct:space@${domain}`) {
        res.json({
            "subject": `acct:space@${domain}`,
            "links": [
                {
                    "rel": "self",
                    "type": "application/activity+json",
                    "href": `https://${domain}/actor`
                }
            ]
        });
    } else {
        res.status(404).send('Not found');
    }
});

// Actor Profile
app.get('/actor', (req, res) => {
    res.json(actor);
});

// Outbox (where we publish activities)
app.get('/outbox', (req, res) => {
    res.json({
        "@context": "https://www.w3.org/ns/activitystreams",
        "id": `https://${domain}/outbox`,
        "type": "OrderedCollection",
        "totalItems": 0,
        "orderedItems": []
    });
});

// Inbox (where we receive activities from others)
app.post('/inbox', (req, res) => {
    const activity = req.body;
    console.log('Received activity:', activity.type);
    res.status(202).send();
});

// Bridge Endpoint: Trigger a broadcast from the local P2P network
app.post('/bridge/publish', (req, res) => {
    const { type, payload } = req.body;
    let content = "";

    if (type === 'listing') {
        content = `CSN Listing: ${payload.name} (${payload.itemType === 'solidarity' ? 'SOLIDARITY' : 'FREE'})`;
        if (payload.itemType === 'solidarity') {
            content += `\nDirect aid to: ${payload.gazaName} (${payload.gazaWallet})`;
        }
    } else if (type === 'mission') {
        content = `CSN MISSION: ${payload.description}\nStatus: ${payload.status.toUpperCase()}`;
    }
    
    // Create an ActivityPub Object
    const activity = {
        "@context": "https://www.w3.org/ns/activitystreams",
        "type": "Create",
        "id": `https://${domain}/activities/${crypto.randomUUID()}`,
        "actor": `https://${domain}/actor`,
        "object": {
            "type": "Note",
            "id": `https://${domain}/objects/${crypto.randomUUID()}`,
            "attributedTo": `https://${domain}/actor`,
            "content": content,
            "to": ["https://www.w3.org/ns/activitystreams#Public"]
        }
    };

    console.log('Broadcasting to Fediverse:', activity.object.content);
    // In a real implementation, we would sign this and POST to followers' inboxes
    res.json({ status: 'Broadcast queued (Simulated)', activity });
});

app.listen(port, () => {
    console.log(`ActivityPub Bridge running at http://${domain}`);
});