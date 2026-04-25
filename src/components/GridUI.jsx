import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CONFIG } from "./grid/gridConfig";

const islandTransition = {
  type: "spring",
  stiffness: 500,
  damping: 30,
  mass: 1,
};

export function UnifiedControlBar({
  currentCollection,
  onSwitch,
  setZoomTrigger,
  isZoomedIn,
  hasActiveSelection,
  nikeFilter,
  onFilterChange,
  isDark,
}) {
  const collections = ["Nike", "New Balance", "Under $150"];
  const nikeFilters = [
    { id: "all", label: "All" },
    { id: "jordan", label: "Jordan" },
    { id: "dunk", label: "Dunk" },
  ];

  const dividerColor = isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)";

  return (
    <div
      className="control-bar-container"
      style={{
        position: "fixed", bottom: "40px", left: "0", right: "0",
        display: "flex", justifyContent: "center", alignItems: "flex-end",
        zIndex: 100, pointerEvents: "none",
      }}
    >
      <motion.div
        className="control-bar-island"
        layout
        transition={islandTransition}
        style={{
          background: isDark
            ? "linear-gradient(135deg, rgba(30,30,30,0.95) 0%, rgba(20,20,20,0.9) 100%)"
            : "linear-gradient(135deg, rgba(255,240,235,0.4) 0%, rgba(255,255,255,0.3) 50%, rgba(245,235,255,0.4) 100%)",
          backdropFilter: "blur(40px) saturate(200%)",
          WebkitBackdropFilter: "blur(40px) saturate(200%)",
          borderRadius: "32px",
          border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.3)",
          boxShadow: isDark
            ? "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)"
            : "0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.5)",
          padding: "6px", display: "flex", alignItems: "center",
          pointerEvents: "auto", height: "56px", overflow: "hidden",
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {hasActiveSelection ? (
            <motion.button
              key="buy-now-mode"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
              transition={{ ...islandTransition, opacity: { duration: 0.2 } }}
              onClick={() => {}}
              style={{
                background: isDark ? "#f0f0f0" : "#000",
                color: isDark ? "#000" : "#fff",
                border: "none", borderRadius: "24px",
                padding: "0 24px", height: "44px",
                fontSize: "14px", fontWeight: "600",
                cursor: "pointer", display: "flex",
                alignItems: "center", whiteSpace: "nowrap",
              }}
              whileTap={{ scale: 0.95 }}
            >
              Buy Now
            </motion.button>
          ) : isZoomedIn ? (
            <motion.div
              key="compact-mode"
              initial={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
              transition={{ ...islandTransition, opacity: { duration: 0.2 } }}
              style={{ display: "flex" }}
            >
              <ControlButton
                icon="remove"
                onClick={() => setZoomTrigger("OUT")}
                label="Zoom Out"
                isDark={isDark}
              />
            </motion.div>
          ) : (
            <motion.div
              key="expanded-mode"
              initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
              transition={{ ...islandTransition, opacity: { duration: 0.2 } }}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <ControlButton
                icon="add"
                onClick={() => setZoomTrigger(CONFIG.zoomIn)}
                label="Zoom In"
                isDark={isDark}
              />

              <motion.div
                layout
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "24px" }}
                transition={{ delay: 0.1 }}
                style={{ width: "1px", background: dividerColor, margin: "0 2px" }}
              />

              <div style={{ display: "flex", gap: "2px" }}>
                {collections.map((name, index) => (
                  <TabButton
                    key={name}
                    isActive={currentCollection === index}
                    onClick={() => onSwitch(index)}
                    isDark={isDark}
                  >
                    {name}
                  </TabButton>
                ))}
              </div>

              {currentCollection === 0 && (
                <div className="desktop-filters">
                  <motion.div
                    layout
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={islandTransition}
                    style={{
                      width: "1px", height: "24px",
                      background: dividerColor,
                      margin: "0 6px", transformOrigin: "center",
                    }}
                  />
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={islandTransition}
                    style={{ display: "flex", gap: "4px" }}
                  >
                    {nikeFilters.map((filter) => (
                      <FilterChip
                        key={filter.id}
                        isActive={nikeFilter === filter.id}
                        onClick={() => onFilterChange(filter.id)}
                        layoutGroup="desktop"
                        isDark={isDark}
                      >
                        {filter.label}
                      </FilterChip>
                    ))}
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {currentCollection === 0 && !isZoomedIn && !hasActiveSelection && (
          <motion.div
            className="mobile-filters"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={islandTransition}
            style={{
              position: "absolute", bottom: "70px", left: 0, right: 0,
              display: "none", justifyContent: "center", pointerEvents: "none",
            }}
          >
            <div style={{
              display: "flex", justifyContent: "center",
              background: isDark ? "rgba(20,20,20,0.9)" : "rgba(255,255,255,0.85)",
              backdropFilter: "blur(40px) saturate(200%)",
              WebkitBackdropFilter: "blur(40px) saturate(200%)",
              borderRadius: "20px",
              border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.3)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              padding: "6px 8px", gap: "4px", pointerEvents: "auto",
            }}>
              {nikeFilters.map((filter) => (
                <FilterChip
                  key={`mobile-${filter.id}`}
                  isActive={nikeFilter === filter.id}
                  onClick={() => onFilterChange(filter.id)}
                  layoutGroup="mobile"
                  isDark={isDark}
                >
                  {filter.label}
                </FilterChip>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-filters { display: flex; align-items: center; }
        .mobile-filters { display: none !important; }
        @media (max-height: 800px) {
          .control-bar-container { bottom: 24px !important; }
          .control-bar-island { height: 48px !important; border-radius: 24px !important; padding: 4px !important; }
        }
        @media (max-height: 650px) {
          .control-bar-container { bottom: 16px !important; }
          .control-bar-island { height: 44px !important; }
        }
        @media (max-width: 768px) {
          .control-bar-container { bottom: 20px !important; }
          .control-bar-island { height: 48px !important; padding: 4px !important; }
          .desktop-filters { display: none !important; }
          .mobile-filters { display: flex !important; }
        }
        @media (max-width: 480px) {
          .control-bar-container { bottom: 16px !important; }
          .control-bar-island { height: 44px !important; }
          .control-button { width: 36px !important; height: 36px !important; }
          .tab-button { padding: 6px 10px !important; font-size: 12px !important; }
          .filter-chip { padding: 4px 8px !important; font-size: 11px !important; }
          .mobile-filters { bottom: 60px !important; }
        }
      `}</style>
    </div>
  );
}

function ControlButton({ onClick, icon, label, isDark }) {
  return (
    <motion.button
      layout="position"
      onClick={onClick}
      className="control-button"
      whileHover={{ scale: 1.05, backgroundColor: "rgba(128,128,128,0.1)" }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.2 }}
      style={{
        width: "44px", height: "44px", borderRadius: "50%",
        border: "none", background: "transparent",
        color: isDark ? "#f0f0f0" : "#111",
        display: "flex", alignItems: "center",
        justifyContent: "center", cursor: "pointer", outline: "none",
        transition: "color 0.4s ease",
      }}
      aria-label={label}
    >
      {icon === "add" ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      )}
    </motion.button>
  );
}

function TabButton({ children, isActive, onClick, isDark }) {
  return (
    <motion.button
      layout onClick={onClick} className="tab-button"
      style={{
        position: "relative", border: "none", background: "transparent",
        color: isDark ? (isActive ? "#000" : "rgba(255,255,255,0.6)") : (isActive ? "#000" : "#666"),
        padding: "8px 16px", borderRadius: "20px",
        fontSize: "14px", fontWeight: "600", cursor: "pointer",
        whiteSpace: "nowrap", zIndex: 1, transition: "color 0.3s ease",
      }}
    >
      {children}
      {isActive && (
        <motion.div
          layoutId="activeTabIndicator"
          transition={islandTransition}
          style={{
            position: "absolute", inset: 0,
            background: isDark ? "rgba(240,240,240,0.95)" : "rgba(255,255,255,0.6)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderRadius: "20px",
            border: isDark ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(255,255,255,0.4)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.6)",
            zIndex: -1,
          }}
        />
      )}
    </motion.button>
  );
}

function FilterChip({ children, isActive, onClick, layoutGroup = "default", isDark }) {
  return (
    <motion.button
      layout onClick={onClick} className="filter-chip"
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
      transition={islandTransition}
      style={{
        position: "relative", border: "none", background: "transparent",
        color: isDark ? (isActive ? "#000" : "rgba(255,255,255,0.6)") : (isActive ? "#fff" : "#555"),
        padding: "6px 12px", borderRadius: "14px",
        fontSize: "12px", fontWeight: "500", cursor: "pointer",
        whiteSpace: "nowrap", zIndex: 1, transition: "color 0.3s ease",
      }}
    >
      {isActive && (
        <motion.div
          layoutId={`activeFilterIndicator-${layoutGroup}`}
          transition={islandTransition}
          style={{
            position: "absolute", inset: 0,
            background: isDark ? "rgba(240,240,240,0.95)" : "rgba(0,0,0,0.85)",
            borderRadius: "14px", zIndex: -1,
          }}
        />
      )}
      {!isActive && (
        <div style={{
          position: "absolute", inset: 0,
          background: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
          borderRadius: "14px", zIndex: -1,
        }} />
      )}
      {children}
    </motion.button>
  );
}