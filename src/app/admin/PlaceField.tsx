"use client";

import { useState } from "react";
import { fieldClass, labelClass } from "@/components/Modal";

/** A list of the masjid's areas, or somewhere else. */
export function PlaceField({ value = "", places }: { value?: string; places: string[] }) {
  const [other, setOther] = useState(Boolean(value) && !places.includes(value));
  return (
    <div className={labelClass}>
      <label>
        Place
        <select
          name={other ? undefined : "venue"}
          defaultValue={other ? "other" : value}
          onChange={(e) => setOther(e.target.value === "other")}
          className={fieldClass}
        >
          <option value="">Select a place</option>
          {places.map((place) => (
            <option key={place}>{place}</option>
          ))}
          <option value="other">Other</option>
        </select>
      </label>
      {other && (
        <input
          name="venue"
          aria-label="Other place"
          placeholder="Where?"
          required
          maxLength={80}
          defaultValue={places.includes(value) ? "" : value}
          className={fieldClass}
        />
      )}
    </div>
  );
}
