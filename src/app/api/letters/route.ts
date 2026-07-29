    // Get conversation history
    let conversationData = await getConversationHistory(childData.id, elfId);
    let messages: any[] = Array.isArray(conversationData?.messages) ? conversationData.messages : [];
    // Add child message to conversation
    messages.push({
      role: 'child',
      content,
      timestamp: new Date(),
    });
    // Generate AI response from elf
    // For now, we'll use a simple placeholder
    // In production, this would call OpenAI or similar
    const elfResponse = await generateElfResponse(childData, elfData, messages);
    messages.push({
      role: 'elf',
      content: elfResponse,
      timestamp: new Date(),
    });