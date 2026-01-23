import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
  Keyboard,
  Platform,
} from 'react-native';
import Text from '../Text';
import { colors } from '../../Utils/color';
import { heightPixel, vh, vw, widthPixel } from '../../Utils/helpers';
import { fonts } from '../../Assets/Fonts';

type PlacePrediction = {
  place_id: string;
  description: string;
  structured_formatting?: {
    main_text: string;
    secondary_text: string;
  };
};

type PlacesAutocompleteDropdownProps = {
  apiKey: string;
  placeholder?: string;
  label?: string;
  required?: boolean;
  value?: string;
  onPlaceSelect: (data: { description: string; place_id: string }, details: any) => void;
  style?: ViewStyle;
  labelStyle?: ViewStyle;
  error?: string;
  textInputContainerStyle?: ViewStyle;
  placeholderTextColor?: string;
  debounce?: number;
  maxHeight?: number;
  /** Delay in ms before hiding suggestions on input blur; use a higher value (e.g. 350) when inside a modal so taps on suggestions are processed before hide. */
  blurDelayMs?: number;
  /** When true, the suggestions list is rendered in the document flow and pushes content below down instead of overlapping. Default: false (overlay). */
  listInFlow?: boolean;
};

const PlacesAutocompleteDropdown: React.FC<PlacesAutocompleteDropdownProps> = ({
  apiKey,
  placeholder = 'Enter city or address',
  label,
  required,
  value,
  onPlaceSelect,
  style,
  labelStyle,
  error,
  textInputContainerStyle,
  placeholderTextColor,
  debounce = 300,
  maxHeight = 250,
  blurDelayMs = 200,
  listInFlow = false,
}) => {
  const [searchText, setSearchText] = useState(value || '');
  const [predictions, setPredictions] = useState<PlacePrediction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [focused, setFocused] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const inputRef = useRef<TextInput>(null);
  const justSelectedRef = useRef(false);
  const blurTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch autocomplete predictions from Google Places API
  const fetchPredictions = async (input: string) => {
    if (!input || input.trim().length < 2) {
      setPredictions([]);
      setShowSuggestions(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(
          input,
        )}&key=${apiKey}&language=en`,
      );
      const data = await response.json();

      if (data.status === 'OK' && data.predictions) {
        setPredictions(data.predictions);
        setShowSuggestions(true);
      } else {
        setPredictions([]);
        setShowSuggestions(false);
      }
    } catch (error) {
      console.error('Error fetching predictions:', error);
      setPredictions([]);
      setShowSuggestions(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Debounced search
  useEffect(() => {
    // Don't fetch predictions if we just selected a place
    if (justSelectedRef.current) {
      return;
    }

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      fetchPredictions(searchText);
    }, debounce);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [searchText]);

  // Fetch place details
  const fetchPlaceDetails = async (placeId: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${apiKey}&fields=geometry,address_components,formatted_address,name`,
      );
      const result = await response.json();
      return result.result;
    } catch (error) {
      console.error('Error fetching place details:', error);
      return null;
    }
  };

  // Handle place selection
  const handlePlaceSelect = async (prediction: PlacePrediction) => {
    // Clear any pending blur timeout
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current);
      blurTimeoutRef.current = null;
    }

    // Set flag to prevent suggestions from showing
    justSelectedRef.current = true;
    
    // Close dropdown immediately
    setShowSuggestions(false);
    setPredictions([]);
    setFocused(false);
    
    // Blur input and dismiss keyboard
    inputRef.current?.blur();
    Keyboard.dismiss();
    
    // Set the search text
    setSearchText(prediction.description);

    // Fetch place details
    const details = await fetchPlaceDetails(prediction.place_id);
    
    // Call the callback with data and details
    onPlaceSelect(
      {
        description: prediction.description,
        place_id: prediction.place_id,
      },
      details,
    );

    // Reset flag after a short delay to allow normal behavior to resume
    setTimeout(() => {
      justSelectedRef.current = false;
    }, 500);
  };

  // Sync external value changes
  useEffect(() => {
    if (value !== undefined && value !== searchText) {
      setSearchText(value);
      // If value is being set externally and matches a selected description, 
      // ensure suggestions are hidden
      if (value && justSelectedRef.current) {
        setShowSuggestions(false);
        setPredictions([]);
      }
    }
  }, [value]);

  return (
    <View style={[{ marginTop: vh * 3 }, style]}>
      {label && (
        <View style={{ flexDirection: 'row', marginBottom: 5 }}>
          <Text
            size={13}
            family="JosefinSans"
            weight="bold"
            style={[
              {
                fontSize: 14,
                color: colors.darkBlack,
                marginLeft: vh,
                fontFamily: fonts.JosefinSans.bold,
              },
              labelStyle,
            ]}>
            {label}
          </Text>
          {required && (
            <Text weight="bold" style={{ color: colors.orange, fontSize: vh * 1.8 }}>
              *
            </Text>
          )}
        </View>
      )}

      <View style={{ position: 'relative' }}>
        <View
          style={[
            {
              width: widthPixel(293),
              height: heightPixel(48),
              borderColor: '#C2CEEE',
              borderWidth: focused ? 3 : 3,
              borderRadius: 30,
              paddingHorizontal: vw * 3,
              backgroundColor: 'transparent',
              flexDirection: 'row',
              alignItems: 'center',
            },
            textInputContainerStyle,
          ]}>
          <TextInput
            ref={inputRef}
            value={searchText}
            onChangeText={setSearchText}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor || colors.darkBlue}
            style={{
              flex: 1,
              height: heightPixel(42),
              fontSize: 16,
              color: colors.darkBlue,
              fontFamily: fonts.JosefinSans.semibold,
            }}
            onFocus={() => {
              setFocused(true);
              if (predictions.length > 0) {
                setShowSuggestions(true);
              }
            }}
            onBlur={() => {
              setFocused(false);
              // Clear any existing timeout
              if (blurTimeoutRef.current) {
                clearTimeout(blurTimeoutRef.current);
              }
              // Delay hiding suggestions so a tap on a suggestion is processed before hide.
              // Use blurDelayMs (e.g. 350 in modals) so onPress can run before the list hides.
              if (!justSelectedRef.current) {
                blurTimeoutRef.current = setTimeout(() => {
                  setShowSuggestions(false);
                  blurTimeoutRef.current = null;
                }, blurDelayMs);
              } else {
                setShowSuggestions(false);
              }
            }}
            returnKeyType="search"
          />
          {isLoading && (
            <ActivityIndicator size="small" color={colors.darkBlue} style={{ marginLeft: 8 }} />
          )}
        </View>

        {/* Suggestions Dropdown */}
        {showSuggestions && predictions.length > 0 && (
          <View
            style={[
              {
                backgroundColor: '#FFFFFF',
                borderColor: '#C2CEEE',
                borderWidth: 1,
                borderRadius: 5,
                maxHeight: maxHeight,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.25,
                shadowRadius: 4,
                elevation: 5,
                overflow: 'hidden',
              },
              listInFlow
                ? { marginTop: 5, width: '100%' }
                : {
                    position: 'absolute',
                    top: heightPixel(48) + 5,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                  },
            ]}>
            <FlatList
              data={predictions}
              keyExtractor={item => item.place_id}
              keyboardShouldPersistTaps="handled"
              nestedScrollEnabled={Platform.OS === 'android'}
              scrollEnabled={true}
              showsVerticalScrollIndicator={true}
              style={{ maxHeight: maxHeight }}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  style={{
                    padding: 10,
                    height: 58,
                    borderBottomWidth: index >= predictions.length - 1 ? 0 : 1,
                    borderBottomColor: '#C2CEEE',
                  }}
                  onPress={() => handlePlaceSelect(item)}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#333',
                      fontFamily: fonts.JosefinSans.semibold,
                    }}>
                    {item.structured_formatting?.main_text || item.description}
                  </Text>
                  {item.structured_formatting?.secondary_text && (
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#666',
                        marginTop: 2,
                        fontFamily: fonts.JosefinSans.regular,
                      }}>
                      {item.structured_formatting.secondary_text}
                    </Text>
                  )}
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>

      {error && (
        <Text
          style={{
            color: colors.red,
            marginTop: vh * 0.7,
            marginLeft: vw * 8,
          }}>
          {error}
        </Text>
      )}
    </View>
  );
};

export default PlacesAutocompleteDropdown;

