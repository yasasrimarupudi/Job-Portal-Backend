exports.sendMessage = (req, res) => {
  res.json({ success: true, message: 'Message sent' });
};

exports.getMessages = (req, res) => {
  res.json({ success: true, messages: [] });
};

exports.getConversation = (req, res) => {
  res.json({ success: true, conversation: [] });
};
