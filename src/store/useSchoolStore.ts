import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  limit,
  query,
  writeBatch,
} from 'firebase/firestore';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  SchoolStoreData,
  Notice,
  Activity,
  BlogPost,
  GalleryItem,
  VideoItem,
  Teacher,
  CommitteeMember,
  Achievement,
  Testimonial,
  RoutineItem,
  FeeRow,
  ResultRecord,
  FacilityItem,
  BusRoute,
  AdmissionInquiry,
  SchoolInfo,
  InquiryStatus,
  ReunionRsvp,
  ReunionRsvpStatus,
  ToastMessage,
} from '../types/school';
import { SEED_DATA } from '../data/seedData';
import {
  auth,
  db,
  googleProvider,
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  handleFirestoreError,
  testFirestoreConnection,
} from '../lib/firebase';

const STORAGE_KEY = 'padma_valley_school_data_v2';

function cleanForFirestore<T extends object>(obj: T): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      out[k] = v;
    }
  }
  return out;
}

function isDataUriImage(url?: string): boolean {
  return Boolean(url && url.startsWith('data:'));
}

interface SchoolContextValue {
  data: SchoolStoreData;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  // Auth & Cloud Sync state
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  cloudConnected: boolean;
  cloudLoading: boolean;
  demoMode: boolean;
  setDemoMode: (val: boolean) => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  seedCloudData: () => Promise<void>;
  refreshAdminLists: () => Promise<void>;
  // Notices CRUD
  addNotice: (notice: Omit<Notice, 'id'>) => void;
  updateNotice: (notice: Notice) => void;
  deleteNotice: (id: string) => void;
  // Activities CRUD
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  updateActivity: (activity: Activity) => void;
  deleteActivity: (id: string) => void;
  // Blogs CRUD
  addBlog: (blog: Omit<BlogPost, 'id'>) => void;
  updateBlog: (blog: BlogPost) => void;
  deleteBlog: (id: string) => void;
  // Gallery CRUD
  addGalleryItem: (item: Omit<GalleryItem, 'id'>) => void;
  deleteGalleryItem: (id: string) => void;
  // Videos CRUD
  addVideoItem: (item: Omit<VideoItem, 'id'>) => void;
  deleteVideoItem: (id: string) => void;
  // Teachers CRUD
  addTeacher: (item: Omit<Teacher, 'id'>) => void;
  updateTeacher: (item: Teacher) => void;
  deleteTeacher: (id: string) => void;
  // Committee CRUD
  addCommitteeMember: (item: Omit<CommitteeMember, 'id'>) => void;
  updateCommitteeMember: (item: CommitteeMember) => void;
  deleteCommitteeMember: (id: string) => void;
  // Achievements CRUD
  addAchievement: (item: Omit<Achievement, 'id'>) => void;
  deleteAchievement: (id: string) => void;
  // Testimonials CRUD
  addTestimonial: (item: Omit<Testimonial, 'id'>) => void;
  deleteTestimonial: (id: string) => void;
  // Routines CRUD
  addRoutine: (item: Omit<RoutineItem, 'id'>) => void;
  deleteRoutine: (id: string) => void;
  // Fees CRUD
  addFeeRow: (item: Omit<FeeRow, 'id'>) => void;
  updateFeeRow: (item: FeeRow) => void;
  deleteFeeRow: (id: string) => void;
  // Results CRUD
  addResult: (item: Omit<ResultRecord, 'id'>) => void;
  deleteResult: (id: string) => void;
  // Facilities CRUD
  addFacility: (item: Omit<FacilityItem, 'id'>) => void;
  deleteFacility: (id: string) => void;
  // Bus Routes CRUD
  addBusRoute: (item: Omit<BusRoute, 'id'>) => void;
  deleteBusRoute: (id: string) => void;
  // School Info
  updateSchoolInfo: (updates: Partial<SchoolInfo>) => void;
  // Inquiries
  submitInquiry: (inquiry: Omit<AdmissionInquiry, 'id' | 'referenceCode' | 'submittedAt' | 'status'>) => AdmissionInquiry;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  deleteInquiry: (id: string) => void;
  // Reunion RSVPs
  submitReunionRsvp: (rsvp: Omit<ReunionRsvp, 'id' | 'ticketCode' | 'registeredAt' | 'status'>) => ReunionRsvp;
  updateRsvpStatus: (id: string, status: ReunionRsvpStatus) => void;
  deleteRsvp: (id: string) => void;
  // Demo reset
  resetDemoData: () => void;
}

const SchoolContext = createContext<SchoolContextValue | null>(null);

function loadInitialData(): SchoolStoreData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_DATA;
    const parsed = JSON.parse(raw) as Partial<SchoolStoreData>;
    return {
      info: { ...SEED_DATA.info, ...(parsed.info || {}) },
      notices: Array.isArray(parsed.notices) && parsed.notices.length ? parsed.notices : SEED_DATA.notices,
      activities: Array.isArray(parsed.activities) && parsed.activities.length ? parsed.activities : SEED_DATA.activities,
      blogs: Array.isArray(parsed.blogs) && parsed.blogs.length ? parsed.blogs : SEED_DATA.blogs,
      gallery: Array.isArray(parsed.gallery) && parsed.gallery.length ? parsed.gallery : SEED_DATA.gallery,
      videos: Array.isArray(parsed.videos) && parsed.videos.length ? parsed.videos : SEED_DATA.videos,
      teachers: Array.isArray(parsed.teachers) && parsed.teachers.length ? parsed.teachers : SEED_DATA.teachers,
      committee: Array.isArray(parsed.committee) && parsed.committee.length ? parsed.committee : SEED_DATA.committee,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : SEED_DATA.inquiries,
      reunionRsvps: Array.isArray(parsed.reunionRsvps) ? parsed.reunionRsvps : SEED_DATA.reunionRsvps,
      testimonials: Array.isArray(parsed.testimonials) && parsed.testimonials.length ? parsed.testimonials : SEED_DATA.testimonials,
      achievements: Array.isArray(parsed.achievements) && parsed.achievements.length ? parsed.achievements : SEED_DATA.achievements,
      routines: Array.isArray(parsed.routines) && parsed.routines.length ? parsed.routines : SEED_DATA.routines,
      fees: Array.isArray(parsed.fees) && parsed.fees.length ? parsed.fees : SEED_DATA.fees,
      results: Array.isArray(parsed.results) && parsed.results.length ? parsed.results : SEED_DATA.results,
      facilities: Array.isArray(parsed.facilities) && parsed.facilities.length ? parsed.facilities : SEED_DATA.facilities,
      busRoutes: Array.isArray(parsed.busRoutes) && parsed.busRoutes.length ? parsed.busRoutes : SEED_DATA.busRoutes,
    };
  } catch {
    return SEED_DATA;
  }
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

async function fetchCollectionBounded<T>(colName: string, maxDocs = 50): Promise<T[] | null> {
  try {
    const snap = await getDocs(query(collection(db, colName), limit(maxDocs)));
    if (snap.empty) return null;
    return snap.docs.map((d) => ({ ...d.data(), id: d.id }) as T);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, colName);
    return null;
  }
}

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SchoolStoreData>(loadInitialData);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [cloudConnected, setCloudConnected] = useState(false);
  const [cloudLoading, setCloudLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(false);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, type: ToastMessage['type'] = 'success') => {
    const id = makeId('toast');
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  // Persist local cache
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  // Helper to sync a doc to Firestore when admin is signed in (and not in local demo preview)
  const syncSetDoc = useCallback(
    async (colName: string, id: string, payload: object, skipIfDataUri?: string) => {
      if (!isAdmin || demoMode) return;
      if (isDataUriImage(skipIfDataUri)) {
        showToast('Uploaded local image kept in browser preview (use an image URL for Cloud sync).', 'info');
        return;
      }
      try {
        await setDoc(doc(db, colName, id), cleanForFirestore(payload));
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `${colName}/${id}`);
        showToast('Cloud sync failed. Saved locally only.', 'error');
      }
    },
    [isAdmin, demoMode, showToast]
  );

  const syncDeleteDoc = useCallback(
    async (colName: string, id: string) => {
      if (!isAdmin || demoMode) return;
      try {
        await deleteDoc(doc(db, colName, id));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `${colName}/${id}`);
        showToast('Cloud delete failed.', 'error');
      }
    },
    [isAdmin, demoMode, showToast]
  );

  // Auth listener + admin role verification
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser && nextUser.emailVerified) {
        if (nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
          setIsAdmin(true);
        } else {
          try {
            const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
            setIsAdmin(adminDoc.exists());
          } catch {
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  // Load public collections from Firestore (bounded reads)
  useEffect(() => {
    let active = true;
    (async () => {
      setCloudLoading(true);
      const ok = await testFirestoreConnection();
      if (!active) return;
      setCloudConnected(ok);

      try {
        const [
          infoSnap,
          notices,
          activities,
          blogs,
          gallery,
          videos,
          teachers,
          committee,
          achievements,
          testimonials,
          routines,
          fees,
          results,
          facilities,
          busRoutes,
        ] = await Promise.all([
          getDoc(doc(db, 'schoolConfig', 'main')).catch(() => null),
          fetchCollectionBounded<Notice>('notices', 40),
          fetchCollectionBounded<Activity>('activities', 40),
          fetchCollectionBounded<BlogPost>('blogs', 40),
          fetchCollectionBounded<GalleryItem>('gallery', 50),
          fetchCollectionBounded<VideoItem>('videos', 30),
          fetchCollectionBounded<Teacher>('teachers', 40),
          fetchCollectionBounded<CommitteeMember>('committee', 30),
          fetchCollectionBounded<Achievement>('achievements', 30),
          fetchCollectionBounded<Testimonial>('testimonials', 30),
          fetchCollectionBounded<RoutineItem>('routines', 60),
          fetchCollectionBounded<FeeRow>('fees', 20),
          fetchCollectionBounded<ResultRecord>('results', 80),
          fetchCollectionBounded<FacilityItem>('facilities', 25),
          fetchCollectionBounded<BusRoute>('busRoutes', 25),
        ]);

        if (!active) return;
        setData((prev) => ({
          ...prev,
          info: infoSnap && infoSnap.exists() ? { ...prev.info, ...(infoSnap.data() as SchoolInfo) } : prev.info,
          notices: notices ?? prev.notices,
          activities: activities ?? prev.activities,
          blogs: blogs ?? prev.blogs,
          gallery: gallery ?? prev.gallery,
          videos: videos ?? prev.videos,
          teachers: teachers ?? prev.teachers,
          committee: committee ?? prev.committee,
          achievements: achievements ?? prev.achievements,
          testimonials: testimonials ?? prev.testimonials,
          routines: routines ?? prev.routines,
          fees: fees ?? prev.fees,
          results: results ?? prev.results,
          facilities: facilities ?? prev.facilities,
          busRoutes: busRoutes ?? prev.busRoutes,
        }));
      } catch {
        // Fallback already in state via SEED_DATA/localStorage
      } finally {
        if (active) setCloudLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Admin-only load of PII collections (inquiries + reunionRsvps)
  const refreshAdminLists = useCallback(async () => {
    if (!isAdmin) return;
    const [inquiries, reunionRsvps] = await Promise.all([
      fetchCollectionBounded<AdmissionInquiry>('inquiries', 100),
      fetchCollectionBounded<ReunionRsvp>('reunionRsvps', 100),
    ]);
    setData((prev) => ({
      ...prev,
      inquiries: inquiries ?? prev.inquiries,
      reunionRsvps: reunionRsvps ?? prev.reunionRsvps,
    }));
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin && !demoMode) {
      refreshAdminLists();
    }
  }, [isAdmin, demoMode, refreshAdminLists]);

  const signInWithGoogle = useCallback(async () => {
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user.emailVerified && cred.user.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setDemoMode(false);
        showToast(`Signed in as Admin (${cred.user.email})`);
      } else {
        const adminDoc = await getDoc(doc(db, 'admins', cred.user.uid));
        if (adminDoc.exists()) {
          setDemoMode(false);
          showToast(`Signed in as Admin (${cred.user.email})`);
        } else {
          showToast('Signed in, but this account is not authorized as an Admin. You can still use Local Demo Mode.', 'info');
        }
      }
    } catch (err) {
      console.error('Sign in failed:', err);
      showToast('Google Sign-In was cancelled or blocked by the browser.', 'error');
    }
  }, [showToast]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
    setIsAdmin(false);
    showToast('Signed out of Admin Cloud', 'info');
  }, [showToast]);

  // Explicit guarded Cloud Seeding button (admin-triggered only)
  const seedCloudData = useCallback(async () => {
    if (!isAdmin) {
      showToast('Sign in as an authorized Admin to seed Cloud Firestore.', 'error');
      return;
    }
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'schoolConfig', 'main'), cleanForFirestore(SEED_DATA.info));
      const groups: Array<[string, Array<{ id: string } & object>]> = [
        ['notices', SEED_DATA.notices],
        ['activities', SEED_DATA.activities],
        ['blogs', SEED_DATA.blogs],
        ['gallery', SEED_DATA.gallery],
        ['videos', SEED_DATA.videos],
        ['teachers', SEED_DATA.teachers],
        ['committee', SEED_DATA.committee],
        ['achievements', SEED_DATA.achievements],
        ['testimonials', SEED_DATA.testimonials],
        ['routines', SEED_DATA.routines],
        ['fees', SEED_DATA.fees],
        ['results', SEED_DATA.results],
        ['facilities', SEED_DATA.facilities],
        ['busRoutes', SEED_DATA.busRoutes],
      ];
      for (const [colName, items] of groups) {
        for (const item of items) {
          batch.set(doc(db, colName, item.id), cleanForFirestore(item));
        }
      }
      await batch.commit();
      setData((prev) => ({
        ...SEED_DATA,
        inquiries: prev.inquiries,
        reunionRsvps: prev.reunionRsvps,
      }));
      showToast('Sample school data synced to Cloud Firestore!');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'batchSeed');
      showToast('Failed to seed Cloud Firestore. Check deployed security rules.', 'error');
    }
  }, [isAdmin, showToast]);

  // ---------- Notices ----------
  const addNotice = useCallback(
    (notice: Omit<Notice, 'id'>) => {
      const newNotice: Notice = { ...notice, id: makeId('notice') };
      setData((prev) => ({ ...prev, notices: [newNotice, ...prev.notices] }));
      syncSetDoc('notices', newNotice.id, newNotice);
      showToast('Notice published to the live board');
    },
    [syncSetDoc, showToast]
  );

  const updateNotice = useCallback(
    (notice: Notice) => {
      setData((prev) => ({
        ...prev,
        notices: prev.notices.map((n) => (n.id === notice.id ? notice : n)),
      }));
      syncSetDoc('notices', notice.id, notice);
      showToast('Notice updated successfully');
    },
    [syncSetDoc, showToast]
  );

  const deleteNotice = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, notices: prev.notices.filter((n) => n.id !== id) }));
      syncDeleteDoc('notices', id);
      showToast('Notice removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Activities ----------
  const addActivity = useCallback(
    (activity: Omit<Activity, 'id'>) => {
      const newActivity: Activity = { ...activity, id: makeId('act') };
      setData((prev) => ({ ...prev, activities: [newActivity, ...prev.activities] }));
      syncSetDoc('activities', newActivity.id, newActivity, newActivity.imageUrl);
      showToast('School activity published');
    },
    [syncSetDoc, showToast]
  );

  const updateActivity = useCallback(
    (activity: Activity) => {
      setData((prev) => ({
        ...prev,
        activities: prev.activities.map((a) => (a.id === activity.id ? activity : a)),
      }));
      syncSetDoc('activities', activity.id, activity, activity.imageUrl);
      showToast('Activity updated');
    },
    [syncSetDoc, showToast]
  );

  const deleteActivity = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, activities: prev.activities.filter((a) => a.id !== id) }));
      syncDeleteDoc('activities', id);
      showToast('Activity deleted', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Blogs ----------
  const addBlog = useCallback(
    (blog: Omit<BlogPost, 'id'>) => {
      const newBlog: BlogPost = { ...blog, id: makeId('blog') };
      setData((prev) => ({ ...prev, blogs: [newBlog, ...prev.blogs] }));
      syncSetDoc('blogs', newBlog.id, newBlog, newBlog.imageUrl);
      showToast('Blog article published');
    },
    [syncSetDoc, showToast]
  );

  const updateBlog = useCallback(
    (blog: BlogPost) => {
      setData((prev) => ({
        ...prev,
        blogs: prev.blogs.map((b) => (b.id === blog.id ? blog : b)),
      }));
      syncSetDoc('blogs', blog.id, blog, blog.imageUrl);
      showToast('Blog article saved');
    },
    [syncSetDoc, showToast]
  );

  const deleteBlog = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, blogs: prev.blogs.filter((b) => b.id !== id) }));
      syncDeleteDoc('blogs', id);
      showToast('Blog article deleted', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Gallery & Videos ----------
  const addGalleryItem = useCallback(
    (item: Omit<GalleryItem, 'id'>) => {
      const newItem: GalleryItem = { ...item, id: makeId('gal') };
      setData((prev) => ({ ...prev, gallery: [newItem, ...prev.gallery] }));
      syncSetDoc('gallery', newItem.id, newItem, newItem.imageUrl);
      showToast('Photo added to gallery');
    },
    [syncSetDoc, showToast]
  );

  const deleteGalleryItem = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, gallery: prev.gallery.filter((g) => g.id !== id) }));
      syncDeleteDoc('gallery', id);
      showToast('Photo removed from gallery', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addVideoItem = useCallback(
    (item: Omit<VideoItem, 'id'>) => {
      const newItem: VideoItem = { ...item, id: makeId('vid') };
      setData((prev) => ({ ...prev, videos: [newItem, ...prev.videos] }));
      syncSetDoc('videos', newItem.id, newItem);
      showToast('Video added to gallery');
    },
    [syncSetDoc, showToast]
  );

  const deleteVideoItem = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, videos: prev.videos.filter((v) => v.id !== id) }));
      syncDeleteDoc('videos', id);
      showToast('Video removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Teachers & Committee ----------
  const addTeacher = useCallback(
    (item: Omit<Teacher, 'id'>) => {
      const created: Teacher = { ...item, id: makeId('t') };
      setData((prev) => ({ ...prev, teachers: [...prev.teachers, created] }));
      syncSetDoc('teachers', created.id, created, created.imageUrl);
      showToast('Faculty profile added');
    },
    [syncSetDoc, showToast]
  );

  const updateTeacher = useCallback(
    (item: Teacher) => {
      setData((prev) => ({
        ...prev,
        teachers: prev.teachers.map((t) => (t.id === item.id ? item : t)),
      }));
      syncSetDoc('teachers', item.id, item, item.imageUrl);
      showToast('Faculty profile updated');
    },
    [syncSetDoc, showToast]
  );

  const deleteTeacher = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, teachers: prev.teachers.filter((t) => t.id !== id) }));
      syncDeleteDoc('teachers', id);
      showToast('Faculty profile removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addCommitteeMember = useCallback(
    (item: Omit<CommitteeMember, 'id'>) => {
      const created: CommitteeMember = { ...item, id: makeId('com') };
      setData((prev) => ({ ...prev, committee: [...prev.committee, created] }));
      syncSetDoc('committee', created.id, created);
      showToast('Committee member added');
    },
    [syncSetDoc, showToast]
  );

  const updateCommitteeMember = useCallback(
    (item: CommitteeMember) => {
      setData((prev) => ({
        ...prev,
        committee: prev.committee.map((m) => (m.id === item.id ? item : m)),
      }));
      syncSetDoc('committee', item.id, item);
      showToast('Committee member updated');
    },
    [syncSetDoc, showToast]
  );

  const deleteCommitteeMember = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, committee: prev.committee.filter((m) => m.id !== id) }));
      syncDeleteDoc('committee', id);
      showToast('Committee member removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Achievements & Testimonials ----------
  const addAchievement = useCallback(
    (item: Omit<Achievement, 'id'>) => {
      const created: Achievement = { ...item, id: makeId('ach') };
      setData((prev) => ({ ...prev, achievements: [created, ...prev.achievements] }));
      syncSetDoc('achievements', created.id, created);
      showToast('Achievement added');
    },
    [syncSetDoc, showToast]
  );

  const deleteAchievement = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, achievements: prev.achievements.filter((a) => a.id !== id) }));
      syncDeleteDoc('achievements', id);
      showToast('Achievement removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addTestimonial = useCallback(
    (item: Omit<Testimonial, 'id'>) => {
      const created: Testimonial = { ...item, id: makeId('test') };
      setData((prev) => ({ ...prev, testimonials: [created, ...prev.testimonials] }));
      syncSetDoc('testimonials', created.id, created);
      showToast('Testimonial added');
    },
    [syncSetDoc, showToast]
  );

  const deleteTestimonial = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, testimonials: prev.testimonials.filter((t) => t.id !== id) }));
      syncDeleteDoc('testimonials', id);
      showToast('Testimonial removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Routines, Fees, Results, Facilities, Bus Routes ----------
  const addRoutine = useCallback(
    (item: Omit<RoutineItem, 'id'>) => {
      const created: RoutineItem = { ...item, id: makeId('rtn') };
      setData((prev) => ({ ...prev, routines: [created, ...prev.routines] }));
      syncSetDoc('routines', created.id, created);
      showToast('Routine / calendar item saved');
    },
    [syncSetDoc, showToast]
  );

  const deleteRoutine = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, routines: prev.routines.filter((r) => r.id !== id) }));
      syncDeleteDoc('routines', id);
      showToast('Routine item removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addFeeRow = useCallback(
    (item: Omit<FeeRow, 'id'>) => {
      const created: FeeRow = { ...item, id: makeId('fee') };
      setData((prev) => ({ ...prev, fees: [...prev.fees, created] }));
      syncSetDoc('fees', created.id, created);
      showToast('Fee row added');
    },
    [syncSetDoc, showToast]
  );

  const updateFeeRow = useCallback(
    (item: FeeRow) => {
      setData((prev) => ({ ...prev, fees: prev.fees.map((f) => (f.id === item.id ? item : f)) }));
      syncSetDoc('fees', item.id, item);
      showToast('Fee structure updated');
    },
    [syncSetDoc, showToast]
  );

  const deleteFeeRow = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, fees: prev.fees.filter((f) => f.id !== id) }));
      syncDeleteDoc('fees', id);
      showToast('Fee row removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addResult = useCallback(
    (item: Omit<ResultRecord, 'id'>) => {
      const created: ResultRecord = { ...item, id: makeId('res') };
      setData((prev) => ({ ...prev, results: [created, ...prev.results] }));
      syncSetDoc('results', created.id, created);
      showToast('Student result published');
    },
    [syncSetDoc, showToast]
  );

  const deleteResult = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, results: prev.results.filter((r) => r.id !== id) }));
      syncDeleteDoc('results', id);
      showToast('Result deleted', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addFacility = useCallback(
    (item: Omit<FacilityItem, 'id'>) => {
      const created: FacilityItem = { ...item, id: makeId('fac') };
      setData((prev) => ({ ...prev, facilities: [...prev.facilities, created] }));
      syncSetDoc('facilities', created.id, created);
      showToast('Facility added');
    },
    [syncSetDoc, showToast]
  );

  const deleteFacility = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, facilities: prev.facilities.filter((f) => f.id !== id) }));
      syncDeleteDoc('facilities', id);
      showToast('Facility removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const addBusRoute = useCallback(
    (item: Omit<BusRoute, 'id'>) => {
      const created: BusRoute = { ...item, id: makeId('bus') };
      setData((prev) => ({ ...prev, busRoutes: [...prev.busRoutes, created] }));
      syncSetDoc('busRoutes', created.id, created);
      showToast('Bus route added');
    },
    [syncSetDoc, showToast]
  );

  const deleteBusRoute = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, busRoutes: prev.busRoutes.filter((b) => b.id !== id) }));
      syncDeleteDoc('busRoutes', id);
      showToast('Bus route removed', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- School Info ----------
  const updateSchoolInfo = useCallback(
    (updates: Partial<SchoolInfo>) => {
      setData((prev) => {
        const nextInfo = { ...prev.info, ...updates };
        syncSetDoc('schoolConfig', 'main', nextInfo, nextInfo.principalImage);
        return { ...prev, info: nextInfo };
      });
      showToast('School information saved');
    },
    [syncSetDoc, showToast]
  );

  // ---------- Inquiries (Public Create -> Firestore forced status: 'New') ----------
  const submitInquiry = useCallback(
    (inquiry: Omit<AdmissionInquiry, 'id' | 'referenceCode' | 'submittedAt' | 'status'>) => {
      const refNum = Math.floor(1050 + Math.random() * 8900);
      const created: AdmissionInquiry = {
        ...inquiry,
        id: makeId('inq'),
        referenceCode: `PV-2027-${refNum}`,
        submittedAt: new Date().toISOString(),
        status: 'New',
      };
      setData((prev) => ({ ...prev, inquiries: [created, ...prev.inquiries] }));
      setDoc(doc(db, 'inquiries', created.id), cleanForFirestore(created)).catch((err) => {
        handleFirestoreError(err, OperationType.CREATE, `inquiries/${created.id}`);
      });
      showToast(`Admission inquiry submitted (${created.referenceCode})`);
      return created;
    },
    [showToast]
  );

  const updateInquiryStatus = useCallback(
    (id: string, status: InquiryStatus) => {
      setData((prev) => {
        const target = prev.inquiries.find((i) => i.id === id);
        if (target) {
          syncSetDoc('inquiries', id, { ...target, status });
        }
        return {
          ...prev,
          inquiries: prev.inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq)),
        };
      });
      showToast(`Inquiry marked as ${status}`);
    },
    [syncSetDoc, showToast]
  );

  const deleteInquiry = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, inquiries: prev.inquiries.filter((inq) => inq.id !== id) }));
      syncDeleteDoc('inquiries', id);
      showToast('Inquiry deleted', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  // ---------- Reunion RSVPs (Public Create -> Firestore forced status: 'Pending') ----------
  const submitReunionRsvp = useCallback(
    (rsvp: Omit<ReunionRsvp, 'id' | 'ticketCode' | 'registeredAt' | 'status'>) => {
      const seq = String(Math.floor(10 + Math.random() * 89));
      const created: ReunionRsvp = {
        ...rsvp,
        id: makeId('rsvp'),
        ticketCode: `PV-REU-${rsvp.batchYear}-${seq}`,
        registeredAt: new Date().toISOString(),
        status: 'Pending',
      };
      setData((prev) => ({ ...prev, reunionRsvps: [created, ...prev.reunionRsvps] }));
      setDoc(doc(db, 'reunionRsvps', created.id), cleanForFirestore(created)).catch((err) => {
        handleFirestoreError(err, OperationType.CREATE, `reunionRsvps/${created.id}`);
      });
      showToast(`Reunion RSVP submitted (${created.ticketCode})`);
      return created;
    },
    [showToast]
  );

  const updateRsvpStatus = useCallback(
    (id: string, status: ReunionRsvpStatus) => {
      setData((prev) => {
        const target = prev.reunionRsvps.find((r) => r.id === id);
        if (target) {
          syncSetDoc('reunionRsvps', id, { ...target, status });
        }
        return {
          ...prev,
          reunionRsvps: prev.reunionRsvps.map((r) => (r.id === id ? { ...r, status } : r)),
        };
      });
      showToast(`Reunion RSVP marked as ${status}`);
    },
    [syncSetDoc, showToast]
  );

  const deleteRsvp = useCallback(
    (id: string) => {
      setData((prev) => ({ ...prev, reunionRsvps: prev.reunionRsvps.filter((r) => r.id !== id) }));
      syncDeleteDoc('reunionRsvps', id);
      showToast('Reunion registration deleted', 'info');
    },
    [syncDeleteDoc, showToast]
  );

  const resetDemoData = useCallback(() => {
    setData(SEED_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Local preview restored to defaults', 'info');
  }, [showToast]);

  return React.createElement(
    SchoolContext.Provider,
    {
      value: {
        data,
        toasts,
        dismissToast,
        showToast,
        user,
        authReady,
        isAdmin,
        cloudConnected,
        cloudLoading,
        demoMode,
        setDemoMode,
        signInWithGoogle,
        signOutUser,
        seedCloudData,
        refreshAdminLists,
        addNotice,
        updateNotice,
        deleteNotice,
        addActivity,
        updateActivity,
        deleteActivity,
        addBlog,
        updateBlog,
        deleteBlog,
        addGalleryItem,
        deleteGalleryItem,
        addVideoItem,
        deleteVideoItem,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addCommitteeMember,
        updateCommitteeMember,
        deleteCommitteeMember,
        addAchievement,
        deleteAchievement,
        addTestimonial,
        deleteTestimonial,
        addRoutine,
        deleteRoutine,
        addFeeRow,
        updateFeeRow,
        deleteFeeRow,
        addResult,
        deleteResult,
        addFacility,
        deleteFacility,
        addBusRoute,
        deleteBusRoute,
        updateSchoolInfo,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        submitReunionRsvp,
        updateRsvpStatus,
        deleteRsvp,
        resetDemoData,
      },
    },
    children
  );
};

export function useSchoolStore(): SchoolContextValue {
  const ctx = useContext(SchoolContext);
  if (!ctx) {
    throw new Error('useSchoolStore must be used inside SchoolProvider');
  }
  return ctx;
}
