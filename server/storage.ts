import {
  type User,
  type InsertUser,
  type Stream,
  type InsertStream,
  type ChatMessage,
  type InsertChatMessage,
  type Gift,
  type InsertGift,
  type Follower,
  type InsertFollower,
  type StreamWithUser,
  type ChatMessageWithUser,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Streams
  getStream(id: string): Promise<StreamWithUser | undefined>;
  getStreams(filter?: { isLive?: boolean }): Promise<StreamWithUser[]>;
  createStream(stream: InsertStream): Promise<Stream>;
  updateStream(id: string, updates: Partial<Stream>): Promise<Stream | undefined>;
  
  // Chat Messages
  getStreamMessages(streamId: string): Promise<ChatMessageWithUser[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Gifts
  getGifts(): Promise<Gift[]>;
  createGift(gift: InsertGift): Promise<Gift>;
  
  // Followers
  getFollowers(userId: string): Promise<User[]>;
  getFollowing(userId: string): Promise<User[]>;
  follow(followerId: string, followingId: string): Promise<Follower>;
  unfollow(followerId: string, followingId: string): Promise<boolean>;
  isFollowing(followerId: string, followingId: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private streams: Map<string, Stream>;
  private chatMessages: Map<string, ChatMessage>;
  private gifts: Map<string, Gift>;
  private followers: Map<string, Follower>;

  constructor() {
    this.users = new Map();
    this.streams = new Map();
    this.chatMessages = new Map();
    this.gifts = new Map();
    this.followers = new Map();
    
    this.seedData();
  }

  private seedData() {
    // Create users
    const users = [
      {
        username: "GamerPro",
        displayName: "GamerPro",
        bio: "محترف ألعاب الفيديو 🎮",
        avatar: "https://i.pravatar.cc/150?img=1",
        diamonds: 5210,
        coins: 1500,
        followersCount: 12500,
        followingCount: 234,
        isLive: true,
      },
      {
        username: "TheVoice",
        displayName: "TheVoice",
        bio: "مطرب وملحن 🎵",
        avatar: "https://i.pravatar.cc/150?img=2",
        diamonds: 8920,
        coins: 3200,
        followersCount: 45200,
        followingCount: 156,
        isLive: true,
      },
      {
        username: "ChefAhmad",
        displayName: "الشيف أحمد",
        bio: "طبخ صحي ولذيذ 👨‍🍳",
        avatar: "https://i.pravatar.cc/150?img=3",
        diamonds: 3450,
        coins: 890,
        followersCount: 23400,
        followingCount: 89,
        isLive: true,
      },
      {
        username: "TalkWithMe",
        displayName: "TalkWithMe",
        bio: "دردشة ومناقشات 💬",
        avatar: "https://i.pravatar.cc/150?img=4",
        diamonds: 2100,
        coins: 650,
        followersCount: 8900,
        followingCount: 342,
        isLive: true,
      },
      {
        username: "BattleKing",
        displayName: "ملك المعارك",
        bio: "بطل المعارك 👑",
        avatar: "https://i.pravatar.cc/150?img=5",
        diamonds: 15600,
        coins: 4500,
        followersCount: 67800,
        followingCount: 123,
        isLive: true,
      },
      {
        username: "MusicStar",
        displayName: "نجمة الموسيقى",
        bio: "موسيقى وأغاني 🎤",
        avatar: "https://i.pravatar.cc/150?img=6",
        diamonds: 12300,
        coins: 3800,
        followersCount: 89000,
        followingCount: 201,
        isLive: true,
      },
    ];

    users.forEach((userData) => {
      const id = randomUUID();
      const user: User = {
        id,
        ...userData,
        agencyName: null,
        createdAt: new Date(),
      };
      this.users.set(id, user);
    });

    // Create streams
    const userArray = Array.from(this.users.values());
    const streams = [
      {
        userId: userArray[0].id,
        title: "ألعاب مع الأصدقاء",
        thumbnail: "https://picsum.photos/seed/stream1/400/600",
        viewerCount: 1234,
        isLive: true,
        isBattle: false,
      },
      {
        userId: userArray[1].id,
        title: "جلسة طرب",
        thumbnail: "https://picsum.photos/seed/stream2/400/600",
        viewerCount: 3456,
        isLive: true,
        isBattle: false,
      },
      {
        userId: userArray[2].id,
        title: "طبخ صحي وسريع",
        thumbnail: "https://picsum.photos/seed/stream3/400/600",
        viewerCount: 890,
        isLive: true,
        isBattle: false,
      },
      {
        userId: userArray[3].id,
        title: "دردشة مسائية",
        thumbnail: "https://picsum.photos/seed/stream4/400/600",
        viewerCount: 567,
        isLive: true,
        isBattle: false,
      },
      {
        userId: userArray[4].id,
        title: "معركة الأساطير",
        thumbnail: "https://picsum.photos/seed/stream5/400/600",
        viewerCount: 5678,
        isLive: true,
        isBattle: true,
        battleOpponentId: userArray[5].id,
        battleScore1: 12450,
        battleScore2: 10320,
      },
    ];

    streams.forEach((streamData) => {
      const id = randomUUID();
      const stream: Stream = {
        id,
        ...streamData,
        battleOpponentId: streamData.battleOpponentId || null,
        battleScore1: streamData.battleScore1 || 0,
        battleScore2: streamData.battleScore2 || 0,
        createdAt: new Date(),
      };
      this.streams.set(id, stream);
    });

    // Create gifts
    const giftData = [
      { name: "هدية", emoji: "🎁", coinPrice: 10 },
      { name: "وردة", emoji: "🌹", coinPrice: 50 },
      { name: "قلب", emoji: "💖", coinPrice: 100 },
      { name: "سيارة", emoji: "🚗", coinPrice: 500 },
      { name: "صاروخ", emoji: "🚀", coinPrice: 1000 },
      { name: "تاج", emoji: "👑", coinPrice: 2000 },
      { name: "ماسة", emoji: "💎", coinPrice: 5000 },
      { name: "قلعة", emoji: "🏰", coinPrice: 10000 },
    ];

    giftData.forEach((gift) => {
      const id = randomUUID();
      this.gifts.set(id, { id, ...gift });
    });

    // Create some chat messages for the first stream
    const firstStreamId = Array.from(this.streams.values())[0].id;
    const chatMessages = [
      {
        streamId: firstStreamId,
        userId: userArray[1].id,
        username: "TheVoice",
        message: "أسطورة! 🔥",
        isGift: false,
      },
      {
        streamId: firstStreamId,
        userId: userArray[2].id,
        username: "ChefAhmad",
        message: "رائع جداً",
        isGift: false,
      },
      {
        streamId: firstStreamId,
        userId: userArray[3].id,
        username: "TalkWithMe",
        message: "واصل 💪",
        isGift: false,
      },
    ];

    chatMessages.forEach((msg) => {
      const id = randomUUID();
      this.chatMessages.set(id, {
        id,
        ...msg,
        giftName: null,
        createdAt: new Date(),
      });
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      id,
      ...insertUser,
      diamonds: insertUser.diamonds || 0,
      coins: insertUser.coins || 0,
      followersCount: 0,
      followingCount: 0,
      isLive: false,
      bio: insertUser.bio || "",
      avatar: insertUser.avatar || "",
      agencyName: insertUser.agencyName || null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  // Streams
  async getStream(id: string): Promise<StreamWithUser | undefined> {
    const stream = this.streams.get(id);
    if (!stream) return undefined;

    const user = await this.getUser(stream.userId);
    if (!user) return undefined;

    let battleOpponent;
    if (stream.isBattle && stream.battleOpponentId) {
      battleOpponent = await this.getUser(stream.battleOpponentId);
    }

    return {
      ...stream,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        avatar: user.avatar,
      },
      battleOpponent: battleOpponent
        ? {
            id: battleOpponent.id,
            username: battleOpponent.username,
            displayName: battleOpponent.displayName,
            avatar: battleOpponent.avatar,
          }
        : undefined,
    };
  }

  async getStreams(filter?: { isLive?: boolean }): Promise<StreamWithUser[]> {
    let streamArray = Array.from(this.streams.values());

    if (filter?.isLive !== undefined) {
      streamArray = streamArray.filter((s) => s.isLive === filter.isLive);
    }

    const streamsWithUsers: StreamWithUser[] = [];
    for (const stream of streamArray) {
      const streamWithUser = await this.getStream(stream.id);
      if (streamWithUser) {
        streamsWithUsers.push(streamWithUser);
      }
    }

    return streamsWithUsers.sort((a, b) => b.viewerCount - a.viewerCount);
  }

  async createStream(insertStream: InsertStream): Promise<Stream> {
    const id = randomUUID();
    const stream: Stream = {
      id,
      ...insertStream,
      viewerCount: 0,
      isLive: true,
      isBattle: insertStream.isBattle || false,
      battleOpponentId: insertStream.battleOpponentId || null,
      battleScore1: 0,
      battleScore2: 0,
      thumbnail: insertStream.thumbnail || "",
      createdAt: new Date(),
    };
    this.streams.set(id, stream);
    return stream;
  }

  async updateStream(id: string, updates: Partial<Stream>): Promise<Stream | undefined> {
    const stream = this.streams.get(id);
    if (!stream) return undefined;
    const updated = { ...stream, ...updates };
    this.streams.set(id, updated);
    return updated;
  }

  // Chat Messages
  async getStreamMessages(streamId: string): Promise<ChatMessageWithUser[]> {
    const messages = Array.from(this.chatMessages.values())
      .filter((msg) => msg.streamId === streamId)
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

    const messagesWithUser: ChatMessageWithUser[] = [];
    for (const msg of messages) {
      const user = await this.getUser(msg.userId);
      messagesWithUser.push({
        ...msg,
        userAvatar: user?.avatar,
      });
    }

    return messagesWithUser;
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const message: ChatMessage = {
      id,
      ...insertMessage,
      isGift: insertMessage.isGift || false,
      giftName: insertMessage.giftName || null,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, message);
    return message;
  }

  // Gifts
  async getGifts(): Promise<Gift[]> {
    return Array.from(this.gifts.values()).sort((a, b) => a.coinPrice - b.coinPrice);
  }

  async createGift(insertGift: InsertGift): Promise<Gift> {
    const id = randomUUID();
    const gift: Gift = { id, ...insertGift };
    this.gifts.set(id, gift);
    return gift;
  }

  // Followers
  async getFollowers(userId: string): Promise<User[]> {
    const followerIds = Array.from(this.followers.values())
      .filter((f) => f.followingId === userId)
      .map((f) => f.followerId);

    const followers: User[] = [];
    for (const id of followerIds) {
      const user = await this.getUser(id);
      if (user) followers.push(user);
    }
    return followers;
  }

  async getFollowing(userId: string): Promise<User[]> {
    const followingIds = Array.from(this.followers.values())
      .filter((f) => f.followerId === userId)
      .map((f) => f.followingId);

    const following: User[] = [];
    for (const id of followingIds) {
      const user = await this.getUser(id);
      if (user) following.push(user);
    }
    return following;
  }

  async follow(followerId: string, followingId: string): Promise<Follower> {
    const existing = await this.isFollowing(followerId, followingId);
    if (existing) {
      throw new Error("Already following");
    }

    const id = randomUUID();
    const follower: Follower = {
      id,
      followerId,
      followingId,
      createdAt: new Date(),
    };
    this.followers.set(id, follower);

    // Update counts
    const followerUser = await this.getUser(followerId);
    const followingUser = await this.getUser(followingId);
    if (followerUser) {
      await this.updateUser(followerId, {
        followingCount: followerUser.followingCount + 1,
      });
    }
    if (followingUser) {
      await this.updateUser(followingId, {
        followersCount: followingUser.followersCount + 1,
      });
    }

    return follower;
  }

  async unfollow(followerId: string, followingId: string): Promise<boolean> {
    const follower = Array.from(this.followers.values()).find(
      (f) => f.followerId === followerId && f.followingId === followingId
    );

    if (!follower) return false;

    this.followers.delete(follower.id);

    // Update counts
    const followerUser = await this.getUser(followerId);
    const followingUser = await this.getUser(followingId);
    if (followerUser) {
      await this.updateUser(followerId, {
        followingCount: Math.max(0, followerUser.followingCount - 1),
      });
    }
    if (followingUser) {
      await this.updateUser(followingId, {
        followersCount: Math.max(0, followingUser.followersCount - 1),
      });
    }

    return true;
  }

  async isFollowing(followerId: string, followingId: string): Promise<boolean> {
    return Array.from(this.followers.values()).some(
      (f) => f.followerId === followerId && f.followingId === followingId
    );
  }
}

export const storage = new MemStorage();
